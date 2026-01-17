export class Step4Features {
  constructor() {
    this.id = "step4";
    this.name = "Fitur CRUD & Business Logic";
    this.description = "Implementasi fitur-fitur aplikasi satu per satu";
  }

  generatePrompt(config, previousResults) {
    const rolesList = config.roles
      ? config.roles
          .map((r) => `   - **${r.name}**: ${r.description}`)
          .join("\n")
      : "   - Admin: Full Access";

    const featuresList = config.features
      ? config.features.map((f, i) => `   ${i + 1}. ${f}`).join("\n")
      : "   - Fitur Standard CRUD";

    return `Peran: Anda adalah Fullstack Developer "10x Engineer".
Tugas: Implementasi FITUR BISNIS & CRUD LENGKAP untuk "${config.projectName}".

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
Kode Fullstack lengkap untuk fitur-fitur tersebut. Prioritaskan keamanan dan kelengkapan fitur CRUD.`;
  }
}
