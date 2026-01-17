import { useState } from "react";
import {
  ArrowLeft,
  Trash2,
  Play,
  Calendar,
  Code2,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { useProjects } from "../hooks/useProjects";

export default function AllProjectsPage({
  onNavigate,
  onSelectProject,
  initialTab = "ongoing",
}) {
  const { projects, deleteProject } = useProjects();
  const [activeTab, setActiveTab] = useState(initialTab); // "ongoing" or "completed"

  const ongoingProjects = projects.filter((p) => p.currentStep <= 6);
  const completedProjects = projects.filter((p) => p.currentStep > 6);

  const handleDelete = (projectId, e) => {
    e.stopPropagation();
    if (window.confirm("Yakin ingin menghapus proyek ini?")) {
      deleteProject(projectId);
    }
  };

  const renderProjectCard = (project) => {
    const progress = ((project.currentStep - 1) / 6) * 100;
    const isCompleted = project.currentStep > 6;

    return (
      <div
        key={project.id}
        className="card group hover:border-cyan-500/50 transition-all duration-300"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-bold">{project.projectName}</h3>
              {isCompleted && (
                <CheckCircle2 className="w-5 h-5 text-green-400" />
              )}
            </div>
            <p className="text-sm text-gray-400">
              {project.backend} + {project.frontend}
            </p>
          </div>
          <button
            onClick={(e) => handleDelete(project.id, e)}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-500/20 rounded-lg"
          >
            <Trash2 className="w-5 h-5 text-red-400" />
          </button>
        </div>

        <div className="space-y-3 mb-4">
          <div>
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-gray-400">Progress</span>
              <span className="text-cyan-400 font-semibold">
                Step {Math.min(project.currentStep, 6)}/6
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  isCompleted ? "bg-green-500" : "bg-cyan-500"
                }`}
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center gap-2 text-gray-400">
              <Code2 className="w-4 h-4" />
              <span>{project.database}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Calendar className="w-4 h-4" />
              <span>
                {new Date(project.updatedAt).toLocaleDateString("id-ID")}
              </span>
            </div>
          </div>

          <div className="text-xs text-gray-500">UI: {project.uiStyle}</div>
        </div>

        <button
          onClick={() => onSelectProject(project)}
          className="btn btn-primary w-full"
        >
          <Play className="w-4 h-4" />
          <span>{isCompleted ? "Lihat Detail" : "Lanjutkan"}</span>
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali</span>
        </button>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-700">
          <button
            onClick={() => setActiveTab("ongoing")}
            className={`pb-3 px-4 font-semibold transition-colors relative ${
              activeTab === "ongoing"
                ? "text-cyan-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>Sedang Berjalan</span>
              {ongoingProjects.length > 0 && (
                <span className="bg-cyan-500/20 text-cyan-400 text-xs px-2 py-0.5 rounded-full">
                  {ongoingProjects.length}
                </span>
              )}
            </div>
            {activeTab === "ongoing" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500" />
            )}
          </button>

          <button
            onClick={() => setActiveTab("completed")}
            className={`pb-3 px-4 font-semibold transition-colors relative ${
              activeTab === "completed"
                ? "text-green-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              <span>Selesai</span>
              {completedProjects.length > 0 && (
                <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full">
                  {completedProjects.length}
                </span>
              )}
            </div>
            {activeTab === "completed" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500" />
            )}
          </button>
        </div>

        {/* Projects Grid */}
        {activeTab === "ongoing" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">
              {ongoingProjects.length} Proyek Sedang Berjalan
            </h2>
            {ongoingProjects.length === 0 ? (
              <div className="card text-center py-12">
                <Clock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">
                  Belum ada proyek yang sedang berjalan
                </p>
                <button
                  onClick={() => onNavigate("new-project")}
                  className="btn btn-primary"
                >
                  Mulai Proyek Baru
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ongoingProjects.map(renderProjectCard)}
              </div>
            )}
          </div>
        )}

        {activeTab === "completed" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">
              {completedProjects.length} Proyek Selesai
            </h2>
            {completedProjects.length === 0 ? (
              <div className="card text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">Belum ada proyek yang selesai</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedProjects.map(renderProjectCard)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
