export class Step2CoreBackend {
  constructor() {
    this.id = "step2";
    this.name = "Core Backend & Keamanan";
    this.description =
      "Setup database, authentication, middleware, dan base classes";
  }

  generatePrompt(config, previousResults) {
    const rolesList = config.roles
      ? config.roles
          .map((r) => `   - **${r.name}**: ${r.description}`)
          .join("\n")
      : "   - Admin: Full Access";

    return `Peran: Anda adalah Senior Backend Engineer & Security Specialist.
Tugas: Implementasi core backend & security system yang ROBUST untuk "${config.projectName}".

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

**KONFIGURASI:**
- Backend: ${config.backend}
- Database: ${config.database}

**OUTPUT:**
Kode backend **LENGKAP** dan siap deploy. Jangan gunakan "..." atau comment TODO. Tulis semua logic auth & middlewarenya.`;
  }
}
