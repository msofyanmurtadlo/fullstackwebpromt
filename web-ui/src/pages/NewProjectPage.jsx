import { useState } from "react";
import {
  ArrowLeft,
  Rocket,
  Check,
  Plus,
  Trash2,
  Shield,
  Zap,
} from "lucide-react";
import { useProjects } from "../hooks/useProjects";

export default function NewProjectPage({ onNavigate, onProjectCreated }) {
  const { createProject } = useProjects();
  const [formData, setFormData] = useState({
    projectName: "",
    backend: "Node.js (Express)",
    database: "PostgreSQL",
    frontend: "React (Vite)",
    uiStyle: "Modern Glassmorphism",
    primaryColor: "#06b6d4",
    budget: "10000000",
    roles: [
      {
        name: "Admin",
        description: "Full access to dashboard and user management",
      },
    ],
    features: ["Authentication (Login/Register)", "Dashboard Analytics"],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const project = createProject({
      ...formData,
      budget: parseInt(formData.budget),
    });
    onProjectCreated(project);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Roles handlers
  const addRole = () => {
    setFormData({
      ...formData,
      roles: [...formData.roles, { name: "", description: "" }],
    });
  };

  const removeRole = (index) => {
    if (formData.roles.length > 1) {
      const newRoles = formData.roles.filter((_, i) => i !== index);
      setFormData({ ...formData, roles: newRoles });
    }
  };

  const updateRole = (index, field, value) => {
    const newRoles = [...formData.roles];
    newRoles[index][field] = value;
    setFormData({ ...formData, roles: newRoles });
  };

  // Features handlers
  const addFeature = () => {
    setFormData({
      ...formData,
      features: [...formData.features, ""],
    });
  };

  const removeFeature = (index) => {
    if (formData.features.length > 1) {
      const newFeatures = formData.features.filter((_, i) => i !== index);
      setFormData({ ...formData, features: newFeatures });
    }
  };

  const updateFeature = (index, value) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali</span>
        </button>

        <div className="card-glow animate-fade-in mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
              <Rocket className="w-6 h-6 text-cyan-500" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Proyek Baru</h1>
              <p className="text-gray-400">Isi detail lengkap aplikasi Anda</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Basic Info */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-200 border-b border-gray-700 pb-2">
                1. Informasi Dasar
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-sm font-semibold mb-2">
                    Nama Aplikasi <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleChange}
                    className="input"
                    placeholder="Contoh: Toko Online Baju"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Backend
                  </label>
                  <select
                    name="backend"
                    value={formData.backend}
                    onChange={handleChange}
                    className="input"
                  >
                    <option>Node.js (Express)</option>
                    <option>Node.js (NestJS)</option>
                    <option>Python (FastAPI)</option>
                    <option>Python (Django)</option>
                    <option>Go (Fiber)</option>
                    <option>PHP (Laravel)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Database
                  </label>
                  <select
                    name="database"
                    value={formData.database}
                    onChange={handleChange}
                    className="input"
                  >
                    <option>PostgreSQL</option>
                    <option>MySQL</option>
                    <option>MongoDB</option>
                    <option>SQLite</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Frontend
                  </label>
                  <select
                    name="frontend"
                    value={formData.frontend}
                    onChange={handleChange}
                    className="input"
                  >
                    <option>React (Vite)</option>
                    <option>Next.js</option>
                    <option>Vue.js</option>
                    <option>Svelte</option>
                    <option>Flutter (Mobile)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Budget (Rp)
                  </label>
                  <input
                    type="number"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="input"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Custom Roles */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-700 pb-2">
                <h3 className="text-xl font-bold text-gray-200 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-purple-400" />
                  2. Aturan Role & Akses
                </h3>
                <button
                  type="button"
                  onClick={addRole}
                  className="btn btn-sm btn-secondary"
                >
                  <Plus className="w-4 h-4" /> Role
                </button>
              </div>

              <div className="space-y-3">
                {formData.roles.map((role, index) => (
                  <div
                    key={index}
                    className="flex gap-3 items-start p-3 bg-gray-800/30 rounded-lg border border-gray-700/50"
                  >
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        placeholder="Nama Role (e.g. Kasir)"
                        value={role.name}
                        onChange={(e) =>
                          updateRole(index, "name", e.target.value)
                        }
                        className="input text-sm"
                        required
                      />
                      <input
                        type="text"
                        placeholder="Deskripsi Akses (e.g. Bisa input transaksi tapi tidak bisa hapus)"
                        value={role.description}
                        onChange={(e) =>
                          updateRole(index, "description", e.target.value)
                        }
                        className="input text-sm text-gray-400"
                        required
                      />
                    </div>
                    {formData.roles.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeRole(index)}
                        className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg mt-1"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Specific Features */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-700 pb-2">
                <h3 className="text-xl font-bold text-gray-200 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  3. Daftar Fitur Khusus
                </h3>
                <button
                  type="button"
                  onClick={addFeature}
                  className="btn btn-sm btn-secondary"
                >
                  <Plus className="w-4 h-4" /> Fitur
                </button>
              </div>

              <div className="space-y-3">
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex gap-3 items-center">
                    <span className="text-gray-500 font-mono w-6 text-right">
                      {index + 1}.
                    </span>
                    <input
                      type="text"
                      placeholder="Jelaskan fitur spesifik (e.g. Export laporan ke PDF dengan grafik bulanan)"
                      value={feature}
                      onChange={(e) => updateFeature(index, e.target.value)}
                      className="input flex-1"
                      required
                    />
                    {formData.features.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeFeature(index)}
                        className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step 4: UI Preferences */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-200 border-b border-gray-700 pb-2">
                4. Preferensi UI
              </h3>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Style Visual
                </label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    "Modern Glassmorphism",
                    "Minimalist Clean",
                    "Dark Mode Premium",
                    "Colorful Vibrant",
                  ].map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, uiStyle: style })
                      }
                      className={`p-3 rounded-lg border text-sm transition-all ${
                        formData.uiStyle === style
                          ? "border-cyan-500 bg-cyan-500/10 text-cyan-400"
                          : "border-gray-700 bg-gray-800/50 hover:border-gray-500"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2 text-center">
                        {formData.uiStyle === style && (
                          <Check className="w-4 h-4" />
                        )}
                        <span>{style}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Warna Utama
                </label>
                <div className="flex gap-3 items-center">
                  <input
                    type="color"
                    name="primaryColor"
                    value={formData.primaryColor}
                    onChange={handleChange}
                    className="w-12 h-12 rounded-lg cursor-pointer border-0 p-0 overflow-hidden"
                  />
                  <input
                    type="text"
                    value={formData.primaryColor}
                    onChange={(e) =>
                      setFormData({ ...formData, primaryColor: e.target.value })
                    }
                    className="input w-32"
                  />
                  <div className="text-xs text-gray-500">
                    Pilih warna branding aplikasi Anda
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Actions */}
            <div className="flex gap-3 pt-6 border-t border-gray-800">
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className="btn btn-secondary flex-1 py-3"
              >
                Batal
              </button>
              <button
                type="submit"
                className="btn btn-primary flex-1 py-3 text-lg"
              >
                <Rocket className="w-5 h-5" />
                <span>Buat Blueprint Proyek</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
