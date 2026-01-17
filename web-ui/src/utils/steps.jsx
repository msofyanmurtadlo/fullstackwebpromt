// Utility file for defining step information and dynamic prompts based on project data
import {
  Code2,
  Database,
  Palette,
  Zap,
  FileCheck,
  FileText,
} from "lucide-react";

export const getStepInfo = (step) => {
  const steps = {
    1: {
      name: "Arsitektur & Fondasi",
      description:
        "Membuat blueprint aplikasi: ERD, struktur folder, dan dependency list",
      icon: <Code2 className="w-6 h-6 text-blue-400" />,
      bgColor: "bg-blue-500/20",
      borderColor: "border-blue-500",
    },
    2: {
      name: "Core Backend & Keamanan",
      description:
        "Setup database, authentication, middleware, dan base classes",
      icon: <Database className="w-6 h-6 text-green-400" />,
      bgColor: "bg-green-500/20",
      borderColor: "border-green-500",
    },
    3: {
      name: "UI Components & Design System",
      description:
        "Membuat komponen UI yang reusable dan design system yang konsisten",
      icon: <Palette className="w-6 h-6 text-purple-400" />,
      bgColor: "bg-purple-500/20",
      borderColor: "border-purple-500",
    },
    4: {
      name: "Fitur CRUD & Business Logic",
      description: "Implementasi fitur-fitur aplikasi satu per satu",
      icon: <Zap className="w-6 h-6 text-orange-400" />,
      bgColor: "bg-orange-500/20",
      borderColor: "border-orange-500",
    },
    5: {
      name: "Refactoring & Quality Control",
      description: "Code review, optimization, dan perbaikan kualitas kode",
      icon: <FileCheck className="w-6 h-6 text-red-400" />,
      bgColor: "bg-red-500/20",
      borderColor: "border-red-500",
    },
    6: {
      name: "Dokumentasi Bisnis & Legal",
      description: "RAB, Proposal, dan MOU untuk deliverables profesional",
      icon: <FileText className="w-6 h-6 text-cyan-400" />,
      bgColor: "bg-cyan-500/20",
      borderColor: "border-cyan-500",
    },
  };

  return steps[step] || steps[1];
};

export const getStepPrompt = (step, project) => {
  // Format helpers
  const rolesList = project.roles
    ? project.roles
        .map((r) => `   - **${r.name}**: ${r.description}`)
        .join("\n")
    : "   - Admin: Full Access";

  const featuresList = project.features
    ? project.features.map((f, i) => `   ${i + 1}. ${f}`).join("\n")
    : "   - Fitur Standard CRUD";

  const prompts = {
    1: () => `Peran: Anda adalah Principal Software Architect.
Tugas: Rancang arsitektur aplikasi "${project.projectName}" dengan stack ${project.backend}.

**KONTEKS APLIKASI:**
**Fitur Utama yang Diminta:**
${featuresList}

**INSTRUKSI STEP 1: ARSITEKTUR & FONDASI**

1. **Analisa Kebutuhan & ERD (Entity Relationship Diagram)**:
   - Buat ERD detail dengan relasi (1:1, 1:N, N:M) untuk mendukung fitur-fitur di atas.
   - Tentukan tipe data spesifik (UUID vs Incremental ID, JSONB, dll).
   - Pastikan entitas mencakup Users, Roles, dan entitas bisnis fitur.
   - Jelaskan indexing strategy untuk performa.
   - Database: ${project.database}

2. **Struktur Folder Modular (Domain-Driven Design Recommended)**:
   - Struktur folder src/modules/[domain]/
   - Pemisahan layers: DTOs, Interfaces, Services, Controllers, Repositories.
   - Setup folder untuk configs (env validation), shared utils, dan middlewares.
   - Jelaskan bagaimana struktur ini mendukung skalabilitas fitur.

3. **Tech Stack & Dependencies Detail**:
   - List dependencies 'dependencies' vs 'devDependencies'.
   - Rekomendasikan library spesifik yang populer (e.g. library Auth, Validation, Date handling).
   - Setup Linter & Formatter.

4. **Setup Development Environment**:
   - Docker Compose setup (jika relevan).
   - Git workflow dan Testing strategy.

**OUTPUT:**
Berikan blueprint arsitektur yang lengkap dalam format Markdown. Fokus pada fondasi yang kokoh sebelum menulis kode fitur.`,

    2: () => `Peran: Anda adalah Senior Backend Engineer & Security Specialist.
Tugas: Implementasi core backend & security system yang ROBUST untuk "${project.projectName}".

**ROLES & RULES ACCESS:**
${rolesList}

**INSTRUKSI STEP 2: CORE BACKEND & KEAMANAN (NO PLACEHOLDERS!)**

1.  **Database Connection & Config**:
    - Setup koneksi DB yang handle disconnect/reconnect secara otomatis.
    - Gunakan Environment Variables untuk semua credentials.

2.  **Authentication System (CRITICAL - Implementasi Penuh)**:
    - **Register**: Validasi input ketat, hash password (Argon2/Bcrypt), prevent duplicate email.
    - **Login**: Generate **Access Token** (Short-lived) & **Refresh Token** (Long-lived, HttpOnly Cookie).
    - **Logout**: Hapus refresh token dari DB/Cookie.
    - **Middleware Auth**: Validasi token di setiap request protected.
    
3.  **Role-Based Access Control (RBAC) - Middleware**:
    - Buat middleware \`verifyRole([...allowedRoles])\` yang fleksibel.
    - Implementasikan logic: Jika user role tidak ada di allowedRoles -> Throw 403 Forbidden.
    - Terapkan middleware ini nanti di routes yang perlu proteksi level Role.

4.  **Error Handling & Security**:
    - **Global Error Handler**: Catch semua error async, jangan biarkan server crash.
    - Rate Limiting: Batasi request login (misal 5x per menit) untuk cegah Brute Force.
    - Helmet & CORS: Config security headers standard.

**OUTPUT:**
Kode backend **LENGKAP** dan siap deploy. Jangan gunakan "..." atau comment TODO. Tulis semua logic auth & middlewarenya.`,

    3: () => `Peran: Anda adalah Lead Frontend Engineer & UI/UX Designer.
Tugas: Buat Design System dan Core Components untuk '${project.projectName}' (${project.uiStyle}).

**INSTRUKSI STEP 3: UI COMPONENTS & DESIGN SYSTEM**

1. **Design System Specification (${project.uiStyle})**:
   - **Color System**: Primary ${project.primaryColor}, semantic colors (success, error, warning).
   - **Typography**: Responsive type scale.
   - **Spacing**: 8pt Grid System.

2. **Smart Components (Role-Aware)**:
   - Buat komponen wrapper \`<ProtectedContent role="admin">\` yang hanya merender children jika user punya role tersebut.
   - Sidebar/Navbar yang otomatis memfilter menu berdasarkan role user login.

3.  **Reusable Atomic Components**:
    - Form Input (Text, Select, Date setup dengan error state).
    - Button (Loading state built-in).
    - Modal & confirmation dialogs.
    - DataTable dengan built-in Pagination & Sort UI.

**OUTPUT:**
Kode komponen UI modular. Pastikan komponen siap menangani logic role-based display.`,

    4: () => `Peran: Anda adalah Fullstack Developer "10x Engineer".
Tugas: Implementasi FITUR BISNIS & CRUD LENGKAP untuk "${project.projectName}".

**FEATURE LIST:**
${featuresList}

**RULE AKSES FITUR:**
${rolesList}

**INSTRUKSI STEP 4: IMPLEMENTASI FITUR (FULL CRUD - NO SKIPPING)**

Pilih 2-3 fitur utama dari list di atas, dan implementasikan **END-TO-END** secara lengkap:

**1. BACKEND (Complete Implementation):**
   - **Model**: Schema DB dengan relasi & constraint.
   - **Repository/Service**: Logic CRUD (Create, Read All with Pagination, Read One, Update, Delete).
   - **Controller**: Handle request, validasi input (Zod/Joi), return response standard.
   - **Routes**: Pasang **Auth Middleware** DAN **Role Middleware** di endpoint yang sensitif.
     *Contoh: DELETE hanya boleh Role Admin.*

**2. FRONTEND (Complete Integration):**
   - **State Management**: Setup store/hook untuk fetch data.
   - **Halaman List**: Tampilkan data di tabel, ada tombol Edit/Delete (jika role allows), Search bar.
   - **Halaman Form**: Create & Edit dalam satu form atau modal. Handle validasi & error message dari backend.
   - **Proteksi Route**: Redirect ke Login/Forbidden jika user tidak punya akses.

**3. UX POLISHING:**
   - Tampilkan **Loading Spinner** saat fetch data.
   - Tampilkan **Toast Notification** saat sukses create/update/delete.
   - Konfirmasi "Apakah Anda yakin?" sebelum Delete.

**IMPORTANT RULES:**
- **JANGAN** menyingkat kode dengan "..." atau "// implement details here". TULIS SEMUANYA.
- Pastikan kode **Copy-Paste Ready** dan jalan.
- Validasi role harus ketat: User biasa tidak boleh akses fitur Admin lewat API.

**OUTPUT:**
Kode Fullstack lengkap untuk fitur-fitur tersebut. Prioritaskan keamanan dan kelengkapan fitur CRUD.`,

    5: () => `Peran: Anda adalah Software QA & DevOps.
Tugas: Audit dan Refactor aplikasi "${project.projectName}".

**INSTRUKSI STEP 5: REFACTORING & OPTIMIZATION**

1. **Code Quality**: DRY principle, clean code, remove dead code/console.log.
2. **Performance**: N+1 Query check, Frontend bundle analysis, Memoization.
3. **Security Audit**:
   - Test roles isolation (pastikan Role B tidak bisa akses fitur Role A).
   - API Security (Rate limiting, Injection prevention).
4. **Testing**:
   - Unit Test suggestion untuk logic fitur utama.
   - Integration Test plan.

**OUTPUT:**
Laporan audit dan kode yang di-refactor/improve.`,

    6: () => `Peran: Anda adalah Project Manager.
Tugas: Finalisasi dokumentasi proyek "${project.projectName}".

**INSTRUKSI STEP 6: DOKUMENTASI & HANDOVER**

1. **README.md (Technical)**: Setup guide, Tech stack overview, Env variables.
2. **User Manual**:
   - Panduan login untuk setiap Role (${project.roles ? project.roles.map((r) => r.name).join(", ") : "User"}).
   - Cara menggunakan fitur-fitur utama.
3. **Business Docs**:
   - **RAB**: Total Budget Rp ${project.budget ? project.budget.toLocaleString("id-ID") : "-"}.
   - **Feature List**: Dokumentasikan fitur yang telah dibangun.
   - **Timeline/Roadmap**.
   - **MOU**: Draft kontrak legal.

**OUTPUT:**
Dokumen Markdown lengkap dan profesional.`,
  };

  const promptFn = prompts[step] || prompts[1];
  return promptFn();
};
