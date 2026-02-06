# 🎯 Heap Visualizer - Interactive Data Structure Learning Tool

An interactive web-based educational tool designed to help users understand the internal working of Heap data structures through real-time visualization and animation.

![Heap Visualizer](https://img.shields.io/badge/React-18.2.0-blue)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3.3.6-06B6D4)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.16.4-FF0055)

## ✨ Features

### 🎨 Beautiful Visualizations
- **Curved Arrows**: Parent-child relationships shown with smooth bezier curves
- **Animated Transitions**: Smooth animations for node swaps and comparisons
- **Color-coded States**: 
  - 🔵 Blue nodes = Being compared
  - 🟡 Yellow nodes = Being swapped
  - 🟣 Purple/Pink gradient = Normal state

### 🎮 Interactive Learning
- **Multiple Practice Problems**: 7 curated heap problems from easy to hard
- **Custom Input**: Enter your own arrays to visualize
- **Real-time Editing**: Double-click any node to modify its value
- **Step-by-Step Control**: Play, pause, next, previous navigation
- **Progress Tracking**: Visual progress bar showing current step

### 📚 Problem Library
1. **Build Min Heap** (Easy)
2. **Build Max Heap** (Easy)
3. **Kth Largest Element** (Medium)
4. **Kth Smallest Element** (Medium)
5. **Heap Sort** (Medium)
6. **Merge K Sorted Arrays** (Hard)
7. **Custom Array Input** (Practice)

### 🎯 Educational Features
- Detailed step descriptions for each operation
- Visual tree and array representations
- Heapify algorithm visualization
- Both Min Heap and Max Heap support

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2 with Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Visualization**: SVG with curved arrows
- **Build Tool**: Vite

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd heap-visualizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready for deployment.

## 📖 How to Use

### Question Selection Page
1. Browse through available heap problems
2. Use the search bar to filter by title, description, or tags
3. View difficulty levels and sample inputs
4. Click "Start Visualizing" on any problem

### Visualizer Page
1. **Enter Input**: Modify the default array or enter your own
2. **Build Heap**: Click to construct the heap with visualizations
3. **Navigate Steps**: 
   - ▶️ Play - Auto-play through all steps
   - ⏸️ Pause - Stop auto-play
   - ◀️ Previous - Go to previous step
   - Next ▶️ - Go to next step
   - ⏮️ Reset - Return to first step
4. **Edit Nodes**: Double-click any node to change its value
5. **Watch Animations**: See comparisons and swaps in action

## 🎨 Color Scheme & UI

- **Background**: Dark gradient (slate-900 → purple-900)
- **Cards**: Glassmorphism with backdrop blur
- **Gradients**: Purple to Pink for primary actions
- **Accents**: Blue for highlights, Yellow for swaps

## 📁 Project Structure

```
heap-visualizer/
├── App.jsx                      # Main app with routing
├── QuestionSelector.jsx         # Question selection page
├── EnhancedHeapVisualizer.jsx  # Visualizer with curved arrows
├── index.html                   # HTML entry point
├── main.jsx                     # React entry point
├── index.css                    # Global styles + Tailwind
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── README.md                    # This file
```

## 🎯 Key Components

### QuestionSelector
- Displays problem library
- Search and filter functionality
- Problem cards with difficulty badges
- Stats dashboard

### EnhancedHeapVisualizer
- SVG-based tree rendering
- Curved arrow connections
- Step-by-step animation control
- Interactive node editing
- Both min and max heap support

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with one click

### Netlify
1. Run `npm run build`
2. Deploy the `dist` folder to Netlify

### Manual Deployment
1. Run `npm run build`
2. Serve the `dist` folder with any static hosting service

## 🎓 Learning Objectives

After using this tool, users will understand:
- How heapify algorithm works
- Difference between min heap and max heap
- Parent-child relationships in binary heaps
- Time complexity of heap operations
- Common heap-based algorithms

## 🔧 Customization

### Adding New Problems
Edit `QuestionSelector.jsx` and add to the `heapQuestions` array:

```javascript
{
  id: 8,
  title: "Your Problem Title",
  difficulty: "Medium",
  description: "Problem description here",
  defaultInput: "1, 2, 3, 4, 5",
  type: "min", // or "max"
  tags: ["Custom", "Practice"]
}
```

### Changing Colors
Edit `tailwind.config.js` to customize the color scheme.

### Animation Speed
In `EnhancedHeapVisualizer.jsx`, modify the interval in the `useEffect`:
```javascript
interval = setInterval(() => {
  // Change 1800 to adjust speed (milliseconds)
}, 1800);
```

## 🐛 Troubleshooting

### Styles not loading
- Ensure Tailwind is properly configured
- Check that `index.css` imports are correct
- Clear browser cache

### Animations not smooth
- Update Framer Motion to latest version
- Check browser compatibility
- Reduce animation complexity for slower devices

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add new heap problems
- Improve animations
- Enhance UI/UX
- Fix bugs
- Add tests

## 📧 Support

For issues or questions, please create an issue in the repository.

## 🎉 Acknowledgments

Built with modern web technologies to make DSA learning more engaging and interactive!

---

**Made with ❤️ for students and developers learning Data Structures & Algorithms**


## 🔌 Backend (Express + PostgreSQL)

The backend lives in `backend/` and provides auth, sessions, custom problems, analytics, and file storage APIs.

### Backend Setup
1. Create a database (PostgreSQL) and load the schema:
   ```bash
   psql $DATABASE_URL -f backend/schema.sql
   ```
2. Copy env file:
   ```bash
   cp backend/.env.example backend/.env
   ```
3. Install backend deps:
   ```bash
   cd backend
   npm install
   ```
4. Run backend:
   ```bash
   npm run dev
   ```

### Frontend ↔ Backend
- The frontend uses `/api` and Vite proxies to `http://localhost:4000`.
- You can override the base with `VITE_API_BASE` in your frontend env.

### Key Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET /api/problems/public`
- `POST /api/problems`
- `POST /api/analytics/event`
- `POST /api/files/upload`
