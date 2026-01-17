import {
  Rocket,
  FolderOpen,
  List,
  Code2,
  Zap,
  Shield,
  Palette,
} from "lucide-react";

export default function HomePage({ onNavigate }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Code2 className="w-10 h-10 text-cyan-500" />
            <div>
              <h1 className="text-3xl font-bold gradient-text">
                AI Prompting Assistant
              </h1>
              <p className="text-gray-400 text-sm">
                Sequential Prompting untuk Fullstack Development
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Card */}
          <div className="card-glow mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">
              Bangun Aplikasi Fullstack dengan{" "}
              <span className="gradient-text">AI</span>
            </h2>
            <p className="text-gray-400 text-lg mb-6">
              Tool ini memandu Anda membangun aplikasi fullstack secara bertahap
              menggunakan AI, dari arsitektur hingga dokumentasi bisnis.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-green-400">
                <Shield className="w-5 h-5" />
                <span>Best Practices Built-in</span>
              </div>
              <div className="flex items-center gap-2 text-blue-400">
                <Zap className="w-5 h-5" />
                <span>60-70% Lebih Cepat</span>
              </div>
              <div className="flex items-center gap-2 text-purple-400">
                <Palette className="w-5 h-5" />
                <span>Hasil Konsisten</span>
              </div>
            </div>
          </div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <button
              onClick={() => onNavigate("new-project")}
              className="card group hover:scale-105 transition-transform duration-300 text-left"
            >
              <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4 group-hover:bg-cyan-500/30 transition-colors">
                <Rocket className="w-6 h-6 text-cyan-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Mulai Proyek Baru</h3>
              <p className="text-gray-400">
                Buat proyek fullstack baru dengan wizard step-by-step
              </p>
            </button>

            <button
              onClick={() => onNavigate("projects-ongoing")}
              className="card group hover:scale-105 transition-transform duration-300 text-left"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/30 transition-colors">
                <FolderOpen className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Lanjutkan Proyek</h3>
              <p className="text-gray-400">
                Lanjutkan proyek yang sedang berjalan dari step terakhir
              </p>
            </button>

            <button
              onClick={() => onNavigate("projects-completed")}
              className="card group hover:scale-105 transition-transform duration-300 text-left"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4 group-hover:bg-purple-500/30 transition-colors">
                <List className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Lihat Semua Proyek</h3>
              <p className="text-gray-400">
                Kelola dan lihat progress semua proyek Anda
              </p>
            </button>
          </div>

          {/* Steps Overview */}
          <div className="card animate-fade-in">
            <h3 className="text-2xl font-bold mb-6">6 Tahap Pengembangan</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  step: 1,
                  title: "Arsitektur & Fondasi",
                  desc: "ERD, struktur folder, dependencies",
                  color: "blue",
                },
                {
                  step: 2,
                  title: "Core Backend & Keamanan",
                  desc: "Database, JWT, middleware",
                  color: "green",
                },
                {
                  step: 3,
                  title: "UI Components & Design",
                  desc: "Design system, components",
                  color: "purple",
                },
                {
                  step: 4,
                  title: "Fitur CRUD",
                  desc: "Backend API + Frontend UI",
                  color: "orange",
                },
                {
                  step: 5,
                  title: "Refactoring & QC",
                  desc: "Code review, security audit",
                  color: "red",
                },
                {
                  step: 6,
                  title: "Dokumentasi",
                  desc: "RAB, proposal, MOU",
                  color: "cyan",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-gray-800/50 rounded-lg p-4 border border-gray-700"
                >
                  <div
                    className={`text-${item.color}-400 font-bold text-sm mb-2`}
                  >
                    STEP {item.step}
                  </div>
                  <h4 className="font-semibold mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          <p>© 2024 Fullstack AI Prompting Assistant - MIT License</p>
        </div>
      </footer>
    </div>
  );
}
