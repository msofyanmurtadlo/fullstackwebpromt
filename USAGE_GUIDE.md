# 🎯 Panduan Penggunaan - Fullstack AI Prompting Assistant

## 📖 Cara Menggunakan Tool Ini

### 1. Jalankan Aplikasi

```bash
npm start
```

> **Note:** Panduan ini menjelaskan penggunaan melalui **CLI Terminal**. Jika Anda menggunakan **Web UI**, silakan lihat [ANTIGRAVITY_WORKFLOW.md](./ANTIGRAVITY_WORKFLOW.md).

### 2. Pilih Menu

Anda akan melihat menu utama:

```
? Apa yang ingin Anda lakukan?
  🚀 Mulai Proyek Baru
  📂 Lanjutkan Proyek
  📋 Lihat Semua Proyek
  ❌ Keluar
```

---

## 🚀 Memulai Proyek Baru

### Step 1: Isi Informasi Proyek

Anda akan ditanya:

1. **Nama Aplikasi**: Contoh: "Toko Online Baju"
2. **Backend Framework**: Pilih dari:
   - Node.js (Express)
   - Node.js (NestJS)
   - Node.js (Fastify)
   - Python (FastAPI)
   - Python (Django)

3. **Database**: Pilih dari:
   - SQLite
   - PostgreSQL
   - MySQL
   - MongoDB

4. **Frontend Framework**: Pilih dari:
   - React (Vite)
   - Next.js
   - Vue.js
   - Vanilla JS + HTML/CSS

5. **UI Style**: Pilih dari:
   - Modern Glassmorphism
   - Minimalist Clean
   - Dark Mode Premium
   - Colorful Vibrant

6. **Warna Utama**: Contoh: #6366f1 (Indigo)

7. **Estimasi Budget**: Contoh: 10000000 (Rp 10 juta)

### Step 2: Tool Membuat Project

Tool akan:

- Generate unique project ID
- Simpan konfigurasi
- Siap untuk memulai Step 1

---

## 📋 Workflow Setiap Step

### Untuk Setiap Step (1-6):

1. **Tool Menampilkan Prompt**

   ```
   ╭─────────────────────────────────────╮
   │ STEP 1/6: Arsitektur & Fondasi      │
   │ Membuat blueprint aplikasi          │
   ╰─────────────────────────────────────╯

   ╭─────────────────────────────────────╮
   │ 📋 PROMPT UNTUK AI:                 │
   │                                     │
   │ [Prompt yang detail dan terstruktur]│
   ╰─────────────────────────────────────╯
   ```

2. **Anda Copy Prompt**
   - Select semua text dalam box "PROMPT UNTUK AI"
   - Copy (Ctrl+C)

3. **Paste ke AI Anda**
   - Buka ChatGPT / Claude / AI lainnya
   - Paste prompt
   - Tunggu AI memberikan response lengkap

4. **Simpan Hasil dari AI**
   - Pilih "✅ Tandai step ini selesai & lanjut"
   - Tool akan membuka editor
   - Paste hasil dari AI
   - Save dan close editor

5. **Tool Menyimpan & Lanjut**
   - Progress tersimpan
   - Otomatis lanjut ke step berikutnya

---

## 🔄 Melanjutkan Proyek

Jika Anda stop di tengah jalan:

1. Jalankan `npm start`
2. Pilih "📂 Lanjutkan Proyek"
3. Pilih project yang ingin dilanjutkan
4. Tool akan lanjut dari step terakhir

---

## 📊 Melihat Semua Proyek

1. Pilih "📋 Lihat Semua Proyek"
2. Anda akan melihat:
   - Nama project
   - Tech stack
   - Progress (X/6 steps)
   - Terakhir diupdate

---

## 💡 Tips & Best Practices

### ✅ DO:

- **Baca prompt dengan teliti** sebelum copy
- **Paste hasil AI secara lengkap** (jangan dipotong)
- **Test kode dari AI** sebelum lanjut ke step berikutnya
- **Gunakan fitur Notes** untuk catatan penting
- **Simpan hasil AI** di file terpisah sebagai backup

### ❌ DON'T:

- **Jangan skip step** - setiap step penting
- **Jangan edit hasil AI** sebelum disimpan
- **Jangan buru-buru** - pastikan setiap step benar
- **Jangan lupa save** setelah paste hasil AI

---

## 🎯 Contoh Lengkap: Membuat Toko Online

### Input Awal:

```
Nama: Toko Baju Online
Backend: Node.js (Express)
Database: PostgreSQL
Frontend: React (Vite)
UI Style: Modern Glassmorphism
Warna: #6366f1
Budget: Rp 15.000.000
```

### Step 1: Arsitektur

**Prompt yang di-generate:**

```
Saya ingin membangun aplikasi "Toko Baju Online" dengan stack Node.js (Express).

INSTRUKSI STEP 1: ARSITEKTUR & FONDASI

1. Buat ERD (Entity Relationship Diagram)...
2. Susun Struktur Folder Modular...
3. List Semua Dependency...
4. Prinsip Arsitektur...
```

**Hasil dari AI:**

- ERD dengan tabel: users, products, categories, orders, order_items
- Struktur folder modular
- List dependencies: express, prisma, bcrypt, jsonwebtoken, dll

### Step 2: Core Backend

**Prompt yang di-generate:**

```
Berdasarkan arsitektur yang telah disetujui...

INSTRUKSI STEP 2: CORE BACKEND & KEAMANAN

1. Setup Koneksi Database ke PostgreSQL...
2. Implementasikan JWT Authentication...
3. Buat Middleware...
4. Buat Base Classes...
```

**Hasil dari AI:**

- Database connection setup
- JWT auth (register, login, logout)
- Middleware (auth, role, error, validation)
- Base classes (Controller, Service, Repository)

### Step 3: UI Components

**Hasil dari AI:**

- Design system dengan color palette
- Reusable components (Button, Input, Card, Modal, Table)
- Layout (Navbar, Sidebar, Footer)
- Glassmorphism styling

### Step 4: Features

**Untuk setiap fitur (User Management, Product Management, Order Management):**

- Backend API lengkap
- Frontend UI lengkap
- Validation
- Authorization
- SEO meta tags

### Step 5: Refactoring

**Hasil dari AI:**

- Code review report
- Security audit findings
- Performance optimizations
- Code quality improvements

### Step 6: Documentation

**Hasil dari AI:**

- RAB detail (breakdown Rp 15 juta)
- Proposal profesional
- Draft MOU
- README.md teknis

---

## 🐛 Troubleshooting

### Problem: Editor tidak terbuka saat save hasil

**Solution:**

```bash
# Set default editor
# Windows (PowerShell)
$env:EDITOR = "notepad"

# macOS/Linux
export EDITOR=nano
```

### Problem: Prompt terlalu panjang untuk AI

**Solution:**

- Beberapa AI punya limit input
- Jika terlalu panjang, copy bagian penting saja
- Atau gunakan AI dengan context window lebih besar (Claude, GPT-4)

### Problem: Hasil AI tidak sesuai

**Solution:**

- Regenerate prompt (pilih opsi "🔄 Regenerate prompt")
- Tambahkan notes untuk klarifikasi
- Paste prompt lagi dengan tambahan instruksi

---

## 📞 Butuh Bantuan?

Jika ada masalah atau pertanyaan:

1. Baca README.md
2. Cek troubleshooting section
3. Buat issue di repository
4. Hubungi developer

---

**Selamat Menggunakan! 🚀**

Dengan tool ini, Anda bisa membangun aplikasi fullstack yang:

- ✅ Terstruktur dengan baik
- ✅ Mengikuti best practices
- ✅ Konsisten dari awal hingga akhir
- ✅ Lengkap dengan dokumentasi bisnis
- ✅ Siap untuk production
