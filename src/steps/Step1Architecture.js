export class Step1Architecture {
  constructor() {
    this.id = "step1";
    this.name = "Arsitektur & Fondasi";
    this.description =
      "Membuat blueprint aplikasi: ERD, struktur folder, dan dependency list";
  }

  generatePrompt(config, previousResults) {
    const featuresList = config.features
      ? config.features.map((f, i) => `   ${i + 1}. ${f}`).join("\n")
      : "   - Fitur Standard CRUD";

    return `Peran: Anda adalah Principal Software Architect.
Tugas: Rancang arsitektur aplikasi "${config.projectName}" dengan stack ${config.backend}.

**KONTEKS APLIKASI:**
**Fitur Utama yang Diminta:**
${featuresList}

**INSTRUKSI STEP 1: ARSITEKTUR & FONDASI**

1. **Analisa Kebutuhan & ERD (Entity Relationship Diagram)**:
   - Buat ERD detail dengan relasi (1:1, 1:N, N:M) untuk mendukung fitur-fitur di atas.
   - Tentukan tipe data spesifik (UUID vs Incremental ID, JSONB, dll).
   - Pastikan entitas mencakup Users, Roles, dan entitas bisnis fitur.
   - Jelaskan indexing strategy untuk performa.
   - Database: ${config.database}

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

**KONFIGURASI PROYEK:**
- Frontend: ${config.frontend}
- UI Style: ${config.uiStyle}
- Primary Color: ${config.primaryColor}

**OUTPUT:**
Berikan blueprint arsitektur yang lengkap dalam format Markdown. Fokus pada fondasi yang kokoh sebelum menulis kode fitur.`;
  }
}
