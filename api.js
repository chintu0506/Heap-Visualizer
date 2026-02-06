const API_BASE = import.meta.env.VITE_API_BASE || '/api';

const request = async (path, options = {}) => {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = body.error || `Request failed: ${res.status}`;
    throw new Error(message);
  }

  return res.json();
};

export const apiGet = (path, options = {}) => request(path, { ...options, method: 'GET' });
export const apiPost = (path, body, options = {}) =>
  request(path, { ...options, method: 'POST', body: JSON.stringify(body || {}) });

export const trackEvent = (eventType, payload = {}) =>
  apiPost('/analytics/event', { eventType, payload }).catch(() => {});
