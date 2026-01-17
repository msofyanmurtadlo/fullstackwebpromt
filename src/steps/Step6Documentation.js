export class Step6Documentation {
  constructor() {
    this.id = "step6";
    this.name = "Dokumentasi Bisnis & Legal";
    this.description = "RAB, Proposal, dan MOU untuk deliverables profesional";
  }

  generatePrompt(config, previousResults) {
    return `**INSTRUKSI STEP 6: DOKUMENTASI BISNIS & LEGAL**

Sebagai penutup proyek "${config.projectName}", buat dokumentasi bisnis yang profesional.

---

## 1. RENCANA ANGGARAN BIAYA (RAB)

**Total Budget: Rp ${config.budget.toLocaleString("id-ID")}**

Buat breakdown detail dengan alokasi sebagai berikut:

### A. Development (60-70% dari total)
\`\`\`
1. Backend Development
   - Database Design & Setup: [Rp]
   - API Development: [Rp]
   - Authentication & Security: [Rp]
   - Business Logic Implementation: [Rp]
   - Testing & Debugging: [Rp]

2. Frontend Development
   - UI/UX Design: [Rp]
   - Component Development: [Rp]
   - Page Implementation: [Rp]
   - Integration dengan Backend: [Rp]
   - Responsive Design: [Rp]

3. Integration & Testing
   - API Integration: [Rp]
   - End-to-End Testing: [Rp]
   - Bug Fixing: [Rp]
\`\`\`

### B. Design & UX (10-15% dari total)
\`\`\`
- UI/UX Research: [Rp]
- Wireframing & Prototyping: [Rp]
- Design System Creation: [Rp]
- Asset Creation (icons, images): [Rp]
- User Testing & Iteration: [Rp]
\`\`\`

### C. Project Management (5-10% dari total)
\`\`\`
- Project Planning: [Rp]
- Communication & Meetings: [Rp]
- Documentation: [Rp]
- Quality Assurance: [Rp]
\`\`\`

### D. Infrastructure & Tools (5-10% dari total)
\`\`\`
- Hosting & Domain (1 tahun): [Rp]
- SSL Certificate: [Rp]
- Development Tools & Licenses: [Rp]
- Third-party Services (if any): [Rp]
\`\`\`

### E. Maintenance & Support (10% dari total)
\`\`\`
- 3 Bulan Post-Launch Support: [Rp]
- Bug Fixes & Minor Updates: [Rp]
- Documentation & Training: [Rp]
\`\`\`

**Format Output:**
- Tabel dengan kolom: Item, Deskripsi, Quantity, Unit Price, Total
- Subtotal per kategori
- Grand Total
- Payment Terms (milestone-based)

---

## 2. PROPOSAL PROYEK

Buat proposal profesional dengan struktur:

### Cover Page
\`\`\`
- Judul Proyek: ${config.projectName}
- Nama Vendor/Developer
- Tanggal Proposal
- Logo (jika ada)
\`\`\`

### Executive Summary
\`\`\`
- Overview singkat proyek
- Tujuan dan manfaat
- Timeline estimasi
- Total investasi
\`\`\`

### 1. Latar Belakang
\`\`\`
- Kebutuhan bisnis yang melatarbelakangi proyek
- Problem statement
- Target users
\`\`\`

### 2. Tujuan Proyek
\`\`\`
- Tujuan bisnis
- Tujuan teknis
- Success metrics/KPI
\`\`\`

### 3. Scope of Work
\`\`\`
**Included:**
- List semua fitur yang akan dibangun
- Deliverables (source code, documentation, etc.)
- Support period

**Not Included:**
- Fitur yang di luar scope
- Third-party integrations yang belum disepakati
- Content creation
\`\`\`

### 4. Technical Specifications
\`\`\`
- Technology Stack:
  - Backend: ${config.backend}
  - Frontend: ${config.frontend}
  - Database: ${config.database}
  
- Architecture Overview
- Security Features
- Performance Targets
- Browser/Device Compatibility
\`\`\`

### 5. Project Timeline
\`\`\`
Buat timeline dengan milestones:

Week 1-2: Architecture & Setup
- Database design
- Project structure
- Development environment

Week 3-4: Core Backend
- Authentication
- Base APIs
- Security implementation

Week 5-6: Frontend Foundation
- Design system
- Reusable components
- Layout implementation

Week 7-10: Feature Development
- Feature 1: [nama]
- Feature 2: [nama]
- Feature 3: [nama]
- etc.

Week 11: Testing & QA
- Bug fixing
- Performance optimization
- Security audit

Week 12: Deployment & Handover
- Production deployment
- Documentation
- Training
\`\`\`

### 6. Investment & Payment Terms
\`\`\`
- Total Investment: Rp ${config.budget.toLocaleString("id-ID")}
- Payment Schedule:
  - Down Payment (30%): Rp [amount] - Upon contract signing
  - Progress Payment (40%): Rp [amount] - After core features complete
  - Final Payment (30%): Rp [amount] - After UAT & deployment
\`\`\`

### 7. Terms & Conditions
\`\`\`
- Revision policy (max X revisions per milestone)
- Change request procedure
- Support & maintenance terms
- Intellectual property rights
- Confidentiality
- Warranty period
\`\`\`

### 8. Team & Expertise
\`\`\`
- Project Manager
- Backend Developer
- Frontend Developer
- UI/UX Designer
- QA Tester
\`\`\`

---

## 3. MEMORANDUM OF UNDERSTANDING (MOU)

Buat draft MOU yang mencakup:

### PREAMBLE
\`\`\`
Pada hari ini, [Tanggal], yang bertanda tangan di bawah ini:

PIHAK PERTAMA (Vendor/Developer):
Nama: [Nama Perusahaan/Individu]
Alamat: [Alamat]
Diwakili oleh: [Nama]

PIHAK KEDUA (Klien):
Nama: [Nama Perusahaan/Individu]
Alamat: [Alamat]
Diwakili oleh: [Nama]

Selanjutnya disebut sebagai "Para Pihak"
\`\`\`

### PASAL 1: RUANG LINGKUP PEKERJAAN
\`\`\`
1.1 PIHAK PERTAMA setuju untuk mengembangkan aplikasi "${config.projectName}"
1.2 Spesifikasi teknis sesuai dengan lampiran Technical Specification
1.3 Deliverables:
    - Source code (backend & frontend)
    - Database schema & migrations
    - API documentation
    - User documentation
    - Deployment guide
\`\`\`

### PASAL 2: JANGKA WAKTU
\`\`\`
2.1 Proyek dimulai pada: [Tanggal Mulai]
2.2 Target selesai: [Tanggal Selesai] (12 minggu)
2.3 Perpanjangan waktu dapat dilakukan atas kesepakatan Para Pihak
\`\`\`

### PASAL 3: NILAI KONTRAK & PEMBAYARAN
\`\`\`
3.1 Nilai kontrak: Rp ${config.budget.toLocaleString("id-ID")}
3.2 Pembayaran dilakukan dalam 3 tahap:
    - Tahap 1 (30%): Setelah penandatanganan kontrak
    - Tahap 2 (40%): Setelah core features selesai & disetujui
    - Tahap 3 (30%): Setelah UAT & deployment
3.3 Pembayaran melalui transfer bank ke rekening PIHAK PERTAMA
\`\`\`

### PASAL 4: HAK CIPTA & KEPEMILIKAN KODE
\`\`\`
4.1 Source code menjadi milik PIHAK KEDUA setelah pelunasan 100%
4.2 PIHAK PERTAMA berhak menggunakan konsep untuk portfolio (tanpa data sensitif)
4.3 PIHAK KEDUA tidak boleh menjual/mendistribusikan source code ke pihak lain
4.4 Open source libraries tetap mengikuti lisensi masing-masing
\`\`\`

### PASAL 5: REVISI & PERUBAHAN
\`\`\`
5.1 Maksimal 3 kali revisi per milestone tanpa biaya tambahan
5.2 Revisi major (perubahan scope) akan dikenakan biaya tambahan
5.3 Change request harus diajukan secara tertulis
5.4 Timeline dapat berubah jika ada perubahan scope
\`\`\`

### PASAL 6: GARANSI & MAINTENANCE
\`\`\`
6.1 Garansi bug-free selama 3 bulan setelah deployment
6.2 Bug fixing gratis selama periode garansi
6.3 Feature baru di luar garansi dikenakan biaya terpisah
6.4 Maintenance & support setelah garansi dapat diperpanjang
\`\`\`

### PASAL 7: KERAHASIAAN
\`\`\`
7.1 Para Pihak wajib menjaga kerahasiaan informasi proyek
7.2 Data dan informasi tidak boleh dibagikan ke pihak ketiga
7.3 Kewajiban kerahasiaan berlaku selama dan setelah proyek selesai
\`\`\`

### PASAL 8: FORCE MAJEURE
\`\`\`
8.1 Para Pihak tidak bertanggung jawab atas keterlambatan akibat force majeure
8.2 Force majeure: bencana alam, perang, pandemi, kebijakan pemerintah
8.3 Pihak yang terkena force majeure wajib memberitahu pihak lain
\`\`\`

### PASAL 9: PENYELESAIAN SENGKETA
\`\`\`
9.1 Sengketa diselesaikan secara musyawarah
9.2 Jika tidak tercapai kesepakatan, diselesaikan melalui mediasi
9.3 Pilihan hukum: Hukum Negara Republik Indonesia
\`\`\`

### PASAL 10: PENUTUP
\`\`\`
10.1 MOU ini dibuat dalam 2 rangkap, masing-masing bermaterai
10.2 MOU berlaku sejak ditandatangani oleh Para Pihak
\`\`\`

**Tanda Tangan:**
\`\`\`
PIHAK PERTAMA                    PIHAK KEDUA


[Nama & Tanda Tangan]            [Nama & Tanda Tangan]
[Tanggal]                        [Tanggal]
\`\`\`

---

## 4. README.md (Technical Documentation)

Buat README.md yang comprehensive:

\`\`\`markdown
# ${config.projectName}

## 📋 Deskripsi
[Deskripsi singkat aplikasi]

## 🚀 Tech Stack
- **Backend**: ${config.backend}
- **Frontend**: ${config.frontend}
- **Database**: ${config.database}

## 📦 Prerequisites
- Node.js >= 18.x
- npm >= 9.x
- ${config.database}

## 🛠️ Installation

### Backend Setup
\`\`\`bash
cd backend
npm install
cp .env.example .env
# Edit .env dengan konfigurasi Anda
npm run migrate
npm run seed
npm run dev
\`\`\`

### Frontend Setup
\`\`\`bash
cd frontend
npm install
cp .env.example .env
npm run dev
\`\`\`

## 🔐 Environment Variables
[List semua env variables yang diperlukan]

## 📚 API Documentation
[Link ke API docs atau inline documentation]

## 🧪 Testing
\`\`\`bash
npm run test
\`\`\`

## 🚢 Deployment
[Deployment instructions]

## 📝 License
[License information]
\`\`\`

---

**OUTPUT FORMAT:**

Berikan semua dokumen di atas dalam format yang siap digunakan:
1. RAB dalam format tabel (Markdown atau Excel-ready)
2. Proposal dalam format dokumen (Markdown atau Word-ready)
3. MOU dalam format legal document
4. README.md dalam format Markdown

Pastikan semua dokumen profesional, lengkap, dan siap untuk diserahkan ke klien.`;
  }
}
