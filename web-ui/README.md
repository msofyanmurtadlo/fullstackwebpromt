# 🎨 Fullstack AI Prompting Assistant - Web UI

**Beautiful React Web Interface** untuk Sequential Prompting Tool

---

## ✨ Features

- 🎨 **Modern Dark Theme** dengan glassmorphism effects
- 📱 **Fully Responsive** - Desktop, tablet, dan mobile
- ⚡ **Fast & Smooth** - Built dengan Vite + React
- 💾 **LocalStorage Persistence** - Data tersimpan di browser
- 🎯 **Interactive UI** - Beautiful animations dan transitions
- 📋 **Copy to Clipboard** - One-click copy prompts
- 📊 **Progress Tracking** - Visual progress bars
- 📝 **Notes System** - Tambahkan catatan untuk setiap step

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd web-ui
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

### 3. Open Browser

```
http://localhost:5173
```

---

## 📁 Project Structure

```
web-ui/
├── src/
│   ├── components/          # Reusable components (future)
│   ├── context/
│   │   └── ProjectContext.jsx    # Project state management
│   ├── pages/
│   │   ├── HomePage.jsx          # Landing page
│   │   ├── NewProjectPage.jsx    # Create new project
│   │   ├── ProjectsListPage.jsx  # List all projects
│   │   └── StepPage.jsx          # Step-by-step workflow
│   ├── utils/
│   │   └── steps.js              # Step prompts & info
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🎨 Design System

### Colors

- **Primary**: Cyan (#06b6d4)
- **Background**: Dark grays (#0f0f0f, #1a1a1a, #242424)
- **Text**: White, grays
- **Accents**: Blue, green, purple, orange, red

### Typography

- **Font**: Inter (Google Fonts)
- **Sizes**: Responsive scale

### Components

- **Cards**: Glassmorphism with hover effects
- **Buttons**: Primary, secondary, outline variants
- **Inputs**: Dark theme with focus states
- **Badges**: Color-coded status indicators

---

## 💡 How to Use

### 1. Create New Project

1. Click "Mulai Proyek Baru"
2. Fill in project information
3. Click "Mulai Proyek"

### 2. Work Through Steps

For each step (1-6):

1. Read the prompt
2. Copy the prompt
3. Paste to AI
4. Copy AI result
5. Paste back
6. Click "Selesai & Lanjut"

### 3. Track Progress

- View all projects
- See progress bars
- Resume from last step
- Delete completed projects

---

## 🛠️ Tech Stack

- React + Vite
- Tailwind CSS
- Lucide React Icons
- LocalStorage

---

## 📦 Build for Production

```bash
npm run build
```

---

**Enjoy building fullstack apps with AI! 🚀**
