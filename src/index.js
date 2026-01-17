import chalk from "chalk";
import inquirer from "inquirer";
import ora from "ora";
import boxen from "boxen";
import figlet from "figlet";
import Conf from "conf";
import { marked } from "marked";
import { markedTerminal } from "marked-terminal";
import { StepManager } from "./steps/StepManager.js";
import { ProjectManager } from "./managers/ProjectManager.js";

// Configure marked for terminal output
marked.use(markedTerminal());

class FullstackPromptingAssistant {
  constructor() {
    this.config = new Conf({ projectName: "fullstack-ai-assistant" });
    this.stepManager = new StepManager();
    this.projectManager = new ProjectManager(this.config);
  }

  displayBanner() {
    console.clear();
    console.log(
      chalk.cyan(
        figlet.textSync("AI Prompting", {
          font: "Standard",
          horizontalLayout: "default",
        }),
      ),
    );
    console.log(
      boxen(
        chalk.white.bold("Fullstack Web Development Assistant\n") +
          chalk.gray(
            "Sequential Prompting untuk Hasil Konsisten & Berstandar Industri",
          ),
        {
          padding: 1,
          margin: 1,
          borderStyle: "round",
          borderColor: "cyan",
        },
      ),
    );
  }

  async start() {
    this.displayBanner();

    const { action } = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message: "Apa yang ingin Anda lakukan?",
        choices: [
          { name: "🚀 Mulai Proyek Baru", value: "new" },
          { name: "📂 Lanjutkan Proyek", value: "continue" },
          { name: "📋 Lihat Semua Proyek", value: "list" },
          { name: "❌ Keluar", value: "exit" },
        ],
      },
    ]);

    switch (action) {
      case "new":
        await this.createNewProject();
        break;
      case "continue":
        await this.continueProject();
        break;
      case "list":
        await this.listProjects();
        break;
      case "exit":
        console.log(chalk.yellow("\n👋 Sampai jumpa!\n"));
        process.exit(0);
    }
  }

  async createNewProject() {
    console.log(chalk.cyan.bold("\n📝 Setup Proyek Baru\n"));

    const answers = await inquirer.prompt([
      {
        type: "input",
        name: "projectName",
        message: "Nama Aplikasi:",
        validate: (input) =>
          input.length > 0 || "Nama aplikasi tidak boleh kosong",
      },
      {
        type: "list",
        name: "backend",
        message: "Backend Framework:",
        choices: [
          "Node.js (Express)",
          "Node.js (NestJS)",
          "Node.js (Fastify)",
          "Python (FastAPI)",
          "Python (Django)",
        ],
      },
      {
        type: "list",
        name: "database",
        message: "Database:",
        choices: ["SQLite", "PostgreSQL", "MySQL", "MongoDB"],
      },
      {
        type: "list",
        name: "frontend",
        message: "Frontend Framework:",
        choices: ["React (Vite)", "Next.js", "Vue.js", "Vanilla JS + HTML/CSS"],
      },
      {
        type: "list",
        name: "uiStyle",
        message: "UI Style:",
        choices: [
          "Modern Glassmorphism",
          "Minimalist Clean",
          "Dark Mode Premium",
          "Colorful Vibrant",
        ],
      },
      {
        type: "input",
        name: "primaryColor",
        message: "Warna Utama (contoh: #6366f1):",
        default: "#6366f1",
      },
      {
        type: "input",
        name: "budget",
        message: "Estimasi Budget (Rp):",
        default: "10000000",
        filter: (input) => parseInt(input.replace(/\D/g, "")),
      },
    ]);

    // --- Dynamic Roles Input ---
    console.log(chalk.cyan.bold("\n🛡️  Konfigurasi Role & Akses"));
    const roles = [
      { name: "Admin", description: "Full access to all features" },
    ];
    let addingRoles = true;

    while (addingRoles) {
      console.log(
        chalk.gray(`\nCurrent Roles: ${roles.map((r) => r.name).join(", ")}`),
      );

      const { addMore } = await inquirer.prompt([
        {
          type: "confirm",
          name: "addMore",
          message: "Tambah Role baru?",
          default: false,
        },
      ]);

      if (!addMore) {
        addingRoles = false;
      } else {
        const roleData = await inquirer.prompt([
          {
            type: "input",
            name: "name",
            message: "Nama Role (e.g. Kasir):",
            validate: (input) => input.length > 0 || "Nama tidak boleh kosong",
          },
          {
            type: "input",
            name: "description",
            message: "Deskripsi Akses:",
            validate: (input) =>
              input.length > 0 || "Deskripsi tidak boleh kosong",
          },
        ]);
        roles.push(roleData);
      }
    }

    // --- Dynamic Features Input ---
    console.log(chalk.cyan.bold("\n⚡ Konfigurasi Fitur Aplikasi"));
    const features = ["Authentication (Login/Register)", "Dashboard Analytics"];
    let addingFeatures = true;

    while (addingFeatures) {
      console.log(
        chalk.gray(
          `\nCurrent Features:\n${features.map((f, i) => `${i + 1}. ${f}`).join("\n")}`,
        ),
      );

      const { addMore } = await inquirer.prompt([
        {
          type: "confirm",
          name: "addMore",
          message: "Tambah Fitur Khusus?",
          default: false,
        },
      ]);

      if (!addMore) {
        addingFeatures = false;
      } else {
        const { featureName } = await inquirer.prompt([
          {
            type: "input",
            name: "featureName",
            message: "Nama Fitur (e.g. Laporan PDF):",
            validate: (input) => input.length > 0 || "Fitur tidak boleh kosong",
          },
        ]);
        features.push(featureName);
      }
    }

    // Combine all data
    const finalProjectData = { ...answers, roles, features };

    const projectId = await this.projectManager.createProject(finalProjectData);

    console.log(
      boxen(
        chalk.green.bold("✅ Proyek berhasil dibuat!\n\n") +
          chalk.white(`ID: ${projectId}\n`) +
          chalk.white(`Nama: ${answers.projectName}\n`) +
          chalk.white(`Stack: ${answers.backend} + ${answers.frontend}`),
        {
          padding: 1,
          margin: 1,
          borderStyle: "round",
          borderColor: "green",
        },
      ),
    );

    await this.runSteps(projectId);
  }

  async continueProject() {
    const projects = this.projectManager.getAllProjects();

    if (projects.length === 0) {
      console.log(
        chalk.yellow("\n⚠️  Belum ada proyek. Silakan buat proyek baru.\n"),
      );
      await this.start();
      return;
    }

    const { projectId } = await inquirer.prompt([
      {
        type: "list",
        name: "projectId",
        message: "Pilih proyek:",
        choices: projects.map((p) => ({
          name: `${p.config.projectName} - Step ${p.currentStep}/6`,
          value: p.id,
        })),
      },
    ]);

    await this.runSteps(projectId);
  }

  async listProjects() {
    const projects = this.projectManager.getAllProjects();

    if (projects.length === 0) {
      console.log(chalk.yellow("\n⚠️  Belum ada proyek.\n"));
      await this.start();
      return;
    }

    console.log(chalk.cyan.bold("\n📋 Daftar Proyek\n"));

    projects.forEach((project, index) => {
      const progress = (project.currentStep / 6) * 100;
      const progressBar = this.createProgressBar(progress);

      console.log(
        boxen(
          chalk.white.bold(`${project.config.projectName}\n\n`) +
            chalk.gray(`ID: ${project.id}\n`) +
            chalk.gray(`Stack: ${project.config.backend}\n`) +
            chalk.gray(`Progress: ${progressBar} ${project.currentStep}/6\n`) +
            chalk.gray(
              `Terakhir diupdate: ${new Date(project.updatedAt).toLocaleString("id-ID")}`,
            ),
          {
            padding: 1,
            margin: { top: 0, bottom: 1, left: 2, right: 2 },
            borderStyle: "round",
            borderColor: project.currentStep === 6 ? "green" : "cyan",
          },
        ),
      );
    });

    await this.start();
  }

  createProgressBar(percentage) {
    const filled = Math.round(percentage / 10);
    const empty = 10 - filled;
    return chalk.green("█".repeat(filled)) + chalk.gray("░".repeat(empty));
  }

  async runSteps(projectId) {
    const project = this.projectManager.getProject(projectId);
    const steps = this.stepManager.getAllSteps();

    while (project.currentStep <= 6) {
      const currentStepIndex = project.currentStep - 1;
      const step = steps[currentStepIndex];

      console.clear();
      this.displayStepHeader(step, project.currentStep);

      // Generate prompt
      const prompt = step.generatePrompt(project.config, project.results);

      // Display prompt
      console.log(
        boxen(
          chalk.white.bold("📋 PROMPT UNTUK AI:\n\n") + chalk.cyan(prompt),
          {
            padding: 1,
            margin: 1,
            borderStyle: "double",
            borderColor: "cyan",
          },
        ),
      );

      // Show instructions
      console.log(chalk.cyan.bold("\n💡 Cara Menggunakan:\n"));
      console.log(chalk.white("1. Copy prompt di atas"));
      console.log(
        chalk.cyan.bold(
          "2. Paste langsung ke chat Antigravity (AI assistant ini)",
        ),
      );
      console.log(
        chalk.white(
          "3. Antigravity akan generate code lengkap dan create files",
        ),
      );
      console.log(
        chalk.white(
          "4. Setelah selesai, tandai step ini selesai untuk lanjut\n",
        ),
      );

      console.log(
        chalk.blue(
          "💡 Tips: Antigravity akan langsung membuat file-file yang diperlukan.\n",
        ),
      );
      console.log(chalk.blue("   Anda tidak perlu copy-paste hasil manual!\n"));

      const { action } = await inquirer.prompt([
        {
          type: "list",
          name: "action",
          message: "Apa yang ingin Anda lakukan?",
          choices: [
            { name: "✅ Tandai step ini selesai & lanjut", value: "complete" },
            { name: "📝 Simpan catatan untuk step ini", value: "note" },
            { name: "🔄 Regenerate prompt", value: "regenerate" },
            { name: "⬅️  Kembali ke menu utama", value: "back" },
          ],
        },
      ]);

      switch (action) {
        case "complete":
          await this.completeStep(projectId, step);
          break;
        case "note":
          await this.saveNote(projectId, step);
          break;
        case "regenerate":
          continue;
        case "back":
          await this.start();
          return;
      }

      if (action === "complete") {
        if (project.currentStep === 6) {
          await this.showCompletion(project);
          await this.start();
          return;
        }
      }
    }
  }

  displayStepHeader(step, currentStep) {
    console.log(
      boxen(
        chalk.white.bold(`STEP ${currentStep}/6: ${step.name}\n\n`) +
          chalk.gray(step.description),
        {
          padding: 1,
          margin: 1,
          borderStyle: "round",
          borderColor: "magenta",
        },
      ),
    );
  }

  async completeStep(projectId, step) {
    // No longer need to paste result - user works directly with Antigravity
    const timestamp = new Date().toLocaleString("id-ID");
    this.projectManager.completeStep(
      projectId,
      step.id,
      `Completed with Antigravity on ${timestamp}`,
    );

    const spinner = ora("Menyimpan progress...").start();
    await this.delay(1000);
    spinner.succeed(chalk.green("✅ Step selesai!"));
    await this.delay(1500);
  }

  async saveNote(projectId, step) {
    const { note } = await inquirer.prompt([
      {
        type: "input",
        name: "note",
        message: "Catatan:",
      },
    ]);

    this.projectManager.addNote(projectId, step.id, note);
    console.log(chalk.green("\n✅ Catatan tersimpan!\n"));
    await this.delay(1500);
  }

  async showCompletion(project) {
    console.clear();
    console.log(
      chalk.green(
        figlet.textSync("SELESAI!", {
          font: "Standard",
          horizontalLayout: "default",
        }),
      ),
    );

    console.log(
      boxen(
        chalk.white.bold(
          `🎉 Proyek "${project.config.projectName}" Selesai!\n\n`,
        ) +
          chalk.gray("Semua 6 tahap telah diselesaikan.\n") +
          chalk.gray("Hasil tersimpan di konfigurasi proyek."),
        {
          padding: 1,
          margin: 1,
          borderStyle: "double",
          borderColor: "green",
        },
      ),
    );

    await this.delay(3000);
  }

  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

// Start the application
const app = new FullstackPromptingAssistant();
app.start().catch(console.error);
