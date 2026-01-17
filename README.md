# 🚀 Fullstack AI Prompting Assistant

**Sequential Prompting Tool untuk Pengembangan Web Fullstack dengan AI**

Tool CLI interaktif yang memandu Anda membangun aplikasi fullstack secara bertahap menggunakan AI (ChatGPT, Claude, dll) dengan hasil yang konsisten dan berstandar industri.

---

## ✨ Fitur Utama

- 📋 **6 Tahap Pengembangan Terstruktur**
  - Step 1: Arsitektur & Fondasi (ERD, Struktur Folder, Dependencies)
  - Step 2: Core Backend & Keamanan (Database, Auth, Middleware)
  - Step 3: UI Components & Design System
  - Step 4: Fitur CRUD & Business Logic
  - Step 5: Refactoring & Quality Control
  - Step 6: Dokumentasi Bisnis & Legal (RAB, Proposal, MOU)

- 💾 **Project Management**
  - Simpan multiple projects
  - Track progress setiap project
  - Resume kapan saja
  - Simpan hasil dari setiap step

- 🎨 **Interactive CLI**
  - Beautiful terminal UI
  - Progress tracking
  - Step-by-step guidance
  - Context-aware prompts

- 📝 **Auto-Generated Prompts**
  - Prompt yang detail dan terstruktur
  - Disesuaikan dengan tech stack Anda
  - Mengingat context dari step sebelumnya
  - Best practices terintegrasi

---

## 🛠️ Installation

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x

### Install Dependencies

```bash
cd fullstack
npm install
```

---

## 🚀 Usage

### Start the Assistant

```bash
npm start
```

### 🖥️ New: Web UI Interface

Untuk pengalaman yang lebih visual dan modern, gunakan Web UI:

```bash
cd web-ui
npm install # (Hanya pertama kali)
npm run dev
```

Buka browser di: `http://localhost:5173`

Lihat **ANTIGRAVITY_WORKFLOW.md** untuk panduan lengkap workflow menggunakan Web UI.

Atau untuk CLI development dengan auto-reload:

```bash
npm run dev
```

### Workflow

1. **Mulai Proyek Baru**
   - Pilih "Mulai Proyek Baru"
   - Isi informasi proyek (nama, tech stack, budget, dll)
   - Tool akan membuat project ID dan menyimpan konfigurasi

2. **Ikuti Step-by-Step**
   - Tool akan menampilkan prompt untuk setiap step
   - Copy prompt dan paste ke AI Anda (ChatGPT, Claude, dll)
   - Tunggu AI memberikan output
   - Paste hasil dari AI kembali ke tool
   - Tandai step selesai dan lanjut ke step berikutnya

3. **Lanjutkan Proyek**
   - Pilih "Lanjutkan Proyek"
   - Pilih project yang ingin dilanjutkan
   - Tool akan melanjutkan dari step terakhir

4. **Lihat Semua Proyek**
   - Pilih "Lihat Semua Proyek"
   - Lihat progress semua project Anda

---

## 📚 Struktur Project

```
fullstack/
├── src/
│   ├── index.js              # Main application
│   ├── managers/
│   │   └── ProjectManager.js # Project CRUD & persistence
│   └── steps/
│       ├── StepManager.js    # Step orchestration
│       ├── Step1Architecture.js
│       ├── Step2CoreBackend.js
│       ├── Step3UIComponents.js
│       ├── Step4Features.js
│       ├── Step5Refactoring.js
│       └── Step6Documentation.js
├── package.json
└── README.md
```

---

## 🎯 Supported Tech Stacks

### Backend

- Node.js (Express)
- Node.js (NestJS)
- Node.js (Fastify)
- Python (FastAPI)
- Python (Django)

### Frontend

- React (Vite)
- Next.js
- Vue.js
- Vanilla JS + HTML/CSS

### Database

- SQLite
- PostgreSQL
- MySQL
- MongoDB

### UI Styles

- Modern Glassmorphism
- Minimalist Clean
- Dark Mode Premium
- Colorful Vibrant

---

## 💡 Mengapa Sequential Prompting?

### ❌ Masalah dengan Prompting Biasa:

- AI sering "lupa" context sebelumnya
- Hasil tidak konsisten
- Kode tidak mengikuti best practices
- Arsitektur tidak terstruktur
- Dokumentasi tidak lengkap

### ✅ Solusi dengan Sequential Prompting:

- **Terstruktur**: Setiap step punya tujuan jelas
- **Konsisten**: Context tersimpan dan digunakan di step berikutnya
- **Best Practices**: Prompt sudah include industry standards
- **Complete**: Dari arsitektur hingga dokumentasi legal
- **Trackable**: Progress tersimpan, bisa dilanjutkan kapan saja

---

## 📖 Contoh Workflow

### Step 1: Arsitektur

```
Input: Nama aplikasi, tech stack
Output: ERD, struktur folder, list dependencies
```

### Step 2: Core Backend

```
Input: Referensi dari Step 1
Output: Database setup, JWT auth, middleware, base classes
```

### Step 3: UI Components

```
Input: UI style preference
Output: Design system, reusable components, layout
```

### Step 4: Features

```
Input: Nama fitur yang akan diimplementasi
Output: Backend API + Frontend UI untuk fitur tersebut
```

### Step 5: Refactoring

```
Input: Semua kode yang sudah dibuat
Output: Code review, security audit, optimization
```

### Step 6: Documentation

```
Input: Budget, project info
Output: RAB, Proposal, MOU, README
```

---

## 🔐 Data Storage

Project data disimpan menggunakan `conf` package di:

- **Windows**: `%APPDATA%\fullstack-ai-assistant\config.json`
- **macOS**: `~/Library/Preferences/fullstack-ai-assistant/config.json`
- **Linux**: `~/.config/fullstack-ai-assistant/config.json`

Data yang disimpan:

- Project configurations
- Current step progress
- Results dari setiap step
- Notes dan catatan

---

## 🎨 Screenshots

```
╭──────────────────────────────────────────────────────╮
│                                                      │
│   Fullstack Web Development Assistant               │
│   Sequential Prompting untuk Hasil Konsisten        │
│   & Berstandar Industri                             │
│                                                      │
╰──────────────────────────────────────────────────────╯

? Apa yang ingin Anda lakukan?
  🚀 Mulai Proyek Baru
  📂 Lanjutkan Proyek
  📋 Lihat Semua Proyek
  ❌ Keluar
```

---

## 🤝 Best Practices

1. **Satu Step Satu Waktu**
   - Jangan skip step
   - Pastikan setiap step selesai dengan baik
   - Review hasil AI sebelum lanjut

2. **Simpan Hasil AI**
   - Paste hasil lengkap dari AI
   - Jangan edit dulu, simpan dulu
   - Bisa di-review nanti

3. **Gunakan Notes**
   - Tambahkan catatan untuk setiap step
   - Catat perubahan atau keputusan penting
   - Berguna untuk referensi nanti

4. **Test Sebelum Lanjut**
   - Implementasikan kode dari AI
   - Test apakah berfungsi
   - Baru lanjut ke step berikutnya

---

## 🐛 Troubleshooting

### Tool tidak bisa start

```bash
# Pastikan Node.js terinstall
node --version

# Install ulang dependencies
rm -rf node_modules package-lock.json
npm install
```

### Config corrupt

```bash
# Hapus config dan mulai fresh
# Windows
del %APPDATA%\fullstack-ai-assistant\config.json

# macOS/Linux
rm ~/.config/fullstack-ai-assistant/config.json
```

---

## 📝 License

MIT License - Bebas digunakan untuk project komersial maupun personal.

---

## 🙏 Credits

Dibuat dengan ❤️ untuk membantu developer memaksimalkan AI dalam pengembangan aplikasi fullstack.

**Tech Stack Tool Ini:**

- Node.js
- Inquirer.js (Interactive CLI)
- Chalk (Terminal colors)
- Boxen (Beautiful boxes)
- Figlet (ASCII art)
- Conf (Config storage)

---

## 📞 Support

Jika ada pertanyaan atau issue, silakan buat issue di repository atau hubungi developer.

---

**Happy Coding! 🚀**
