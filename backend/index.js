import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { query } from './db.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 4000;
const uploadDir = process.env.UPLOAD_DIR || 'uploads';
const uploadsPath = path.join(__dirname, uploadDir);

if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsPath),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '');
    cb(null, `${crypto.randomUUID()}${ext}`);
  }
});

const upload = multer({ storage });

app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: false
}));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('tiny'));

app.use('/uploads', express.static(uploadsPath));

const signAccessToken = (user) => {
  const payload = { sub: user.id, email: user.email, name: user.name };
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h'
  });
};

const authOptional = async (req, _res, next) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return next();

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
  } catch (_err) {
    req.user = null;
  }
  return next();
};

const requireAuth = (req, res, next) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Missing token' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (_err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post('/api/auth/register', async (req, res) => {
  const { email, name, password } = req.body || {};
  if (!email || !name || !password) {
    return res.status(400).json({ error: 'email, name, and password required' });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  try {
    const result = await query(
      'INSERT INTO users (email, name, password_hash) VALUES ($1, $2, $3) RETURNING id, email, name',
      [email.toLowerCase(), name, passwordHash]
    );
    const user = result.rows[0];
    const accessToken = signAccessToken(user);
    const refreshToken = crypto.randomUUID();

    await query(
      'INSERT INTO sessions (user_id, refresh_token) VALUES ($1, $2)',
      [user.id, refreshToken]
    );

    return res.json({ user, accessToken, refreshToken });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'Email already registered' });
    }
    return res.status(500).json({ error: 'Failed to register' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'email and password required' });
  }

  const result = await query(
    'SELECT id, email, name, password_hash FROM users WHERE email = $1',
    [email.toLowerCase()]
  );
  const user = result.rows[0];
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const accessToken = signAccessToken(user);
  const refreshToken = crypto.randomUUID();

  await query('INSERT INTO sessions (user_id, refresh_token) VALUES ($1, $2)', [user.id, refreshToken]);

  return res.json({
    user: { id: user.id, email: user.email, name: user.name },
    accessToken,
    refreshToken
  });
});

app.post('/api/auth/refresh', async (req, res) => {
  const { refreshToken } = req.body || {};
  if (!refreshToken) return res.status(400).json({ error: 'refreshToken required' });

  const result = await query(
    'SELECT sessions.id, users.id AS user_id, users.email, users.name FROM sessions JOIN users ON users.id = sessions.user_id WHERE refresh_token = $1 AND revoked_at IS NULL',
    [refreshToken]
  );
  const row = result.rows[0];
  if (!row) return res.status(401).json({ error: 'Invalid refresh token' });

  const accessToken = signAccessToken({ id: row.user_id, email: row.email, name: row.name });
  return res.json({ accessToken });
});

app.post('/api/auth/logout', async (req, res) => {
  const { refreshToken } = req.body || {};
  if (!refreshToken) return res.status(400).json({ error: 'refreshToken required' });
  await query('UPDATE sessions SET revoked_at = NOW() WHERE refresh_token = $1', [refreshToken]);
  return res.json({ ok: true });
});

app.get('/api/auth/me', requireAuth, async (req, res) => {
  const result = await query('SELECT id, email, name FROM users WHERE id = $1', [req.user.sub]);
  const user = result.rows[0];
  return res.json({ user });
});

app.get('/api/problems/public', async (_req, res) => {
  const result = await query(
    'SELECT id, title, description, difficulty, default_input, type, metadata, visibility FROM problems WHERE visibility = $1 ORDER BY created_at DESC',
    ['public']
  );
  return res.json({ problems: result.rows });
});

app.get('/api/problems/mine', requireAuth, async (req, res) => {
  const result = await query(
    'SELECT id, title, description, difficulty, default_input, type, metadata, visibility FROM problems WHERE owner_id = $1 ORDER BY created_at DESC',
    [req.user.sub]
  );
  return res.json({ problems: result.rows });
});

app.post('/api/problems', requireAuth, async (req, res) => {
  const { title, description, difficulty, defaultInput, type, metadata, visibility } = req.body || {};
  if (!title || !description || !difficulty || !defaultInput || !type) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const result = await query(
    `INSERT INTO problems (owner_id, title, description, difficulty, default_input, type, metadata, visibility)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id, title, description, difficulty, default_input, type, metadata, visibility`,
    [req.user.sub, title, description, difficulty, defaultInput, type, metadata || {}, visibility || 'private']
  );
  return res.status(201).json({ problem: result.rows[0] });
});

app.put('/api/problems/:id', requireAuth, async (req, res) => {
  const { title, description, difficulty, defaultInput, type, metadata, visibility } = req.body || {};
  const { id } = req.params;

  const result = await query(
    `UPDATE problems
     SET title = COALESCE($1, title),
         description = COALESCE($2, description),
         difficulty = COALESCE($3, difficulty),
         default_input = COALESCE($4, default_input),
         type = COALESCE($5, type),
         metadata = COALESCE($6, metadata),
         visibility = COALESCE($7, visibility),
         updated_at = NOW()
     WHERE id = $8 AND owner_id = $9
     RETURNING id, title, description, difficulty, default_input, type, metadata, visibility`,
    [title, description, difficulty, defaultInput, type, metadata, visibility, id, req.user.sub]
  );

  if (result.rows.length === 0) return res.status(404).json({ error: 'Problem not found' });
  return res.json({ problem: result.rows[0] });
});

app.delete('/api/problems/:id', requireAuth, async (req, res) => {
  const result = await query('DELETE FROM problems WHERE id = $1 AND owner_id = $2', [req.params.id, req.user.sub]);
  if (result.rowCount === 0) return res.status(404).json({ error: 'Problem not found' });
  return res.json({ ok: true });
});

app.post('/api/analytics/event', authOptional, async (req, res) => {
  const { eventType, payload } = req.body || {};
  if (!eventType) return res.status(400).json({ error: 'eventType required' });

  await query(
    'INSERT INTO analytics_events (user_id, event_type, payload, user_agent, ip_address) VALUES ($1, $2, $3, $4, $5)',
    [req.user?.sub || null, eventType, payload || {}, req.headers['user-agent'] || null, req.ip]
  );

  return res.json({ ok: true });
});

app.post('/api/files/upload', authOptional, upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'file required' });

  const result = await query(
    `INSERT INTO files (owner_id, original_name, storage_path, mime_type, size_bytes)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, original_name, storage_path, mime_type, size_bytes`,
    [req.user?.sub || null, req.file.originalname, req.file.filename, req.file.mimetype, req.file.size]
  );

  const file = result.rows[0];
  return res.status(201).json({
    file: {
      id: file.id,
      originalName: file.original_name,
      mimeType: file.mime_type,
      sizeBytes: file.size_bytes,
      url: `/uploads/${file.storage_path}`
    }
  });
});

app.get('/api/files/:id', async (req, res) => {
  const result = await query('SELECT storage_path, mime_type FROM files WHERE id = $1', [req.params.id]);
  const file = result.rows[0];
  if (!file) return res.status(404).json({ error: 'File not found' });
  return res.type(file.mime_type).sendFile(path.join(uploadsPath, file.storage_path));
});

app.listen(port, () => {
  console.log(`Heaps backend listening on ${port}`);
});
