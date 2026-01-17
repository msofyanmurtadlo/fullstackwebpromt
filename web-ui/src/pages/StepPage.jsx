import { useState } from "react";
import {
  ArrowLeft,
  Copy,
  Check,
  ChevronRight,
  FileText,
  Save,
  StickyNote,
  History,
  Sparkles,
} from "lucide-react";
import { useProjects } from "../hooks/useProjects";
import { getStepPrompt, getStepInfo } from "../utils/steps.jsx";

export default function StepPage({
  project,
  currentStep,
  onNavigate,
  onStepComplete,
}) {
  const { completeStep, addNote } = useProjects();
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState("");
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [activeTab, setActiveTab] = useState("current"); // "current" or "history"
  const [selectedHistoryStep, setSelectedHistoryStep] = useState(1);

  const stepInfo = getStepInfo(currentStep);
  const prompt = getStepPrompt(currentStep, project);

  const handleCopy = (textToCopy = prompt) => {
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleComplete = () => {
    completeStep(
      project.id,
      `step${currentStep}`,
      `Completed with Antigravity on ${new Date().toLocaleString("id-ID")}`,
    );
    onStepComplete(currentStep);
  };

  const handleAddNote = () => {
    if (note.trim()) {
      addNote(project.id, `step${currentStep}`, note);
      setNote("");
      setShowNoteInput(false);
    }
  };

  // Get completed steps for history
  const completedSteps = [];
  for (let i = 1; i < currentStep; i++) {
    if (project.results[`step${i}`]) {
      completedSteps.push(i);
    }
  }

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali ke Home</span>
        </button>

        {/* Project Info */}
        <div className="card mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-1">{project.projectName}</h2>
              <p className="text-gray-400">
                {project.backend} + {project.frontend}
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400 mb-1">Progress</div>
              <div className="text-2xl font-bold text-cyan-400">
                {currentStep}/6
              </div>
            </div>
          </div>
        </div>

        {/* Step Progress */}
        <div className="card mb-6">
          <div className="flex items-center gap-2 mb-4">
            {[1, 2, 3, 4, 5, 6].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div
                  className={`w-full h-2 rounded-full transition-all ${
                    step < currentStep
                      ? "bg-green-500"
                      : step === currentStep
                        ? "bg-cyan-500 animate-pulse"
                        : "bg-gray-700"
                  }`}
                ></div>
                {step < 6 && (
                  <ChevronRight className="w-4 h-4 text-gray-600 mx-1" />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-400 mb-1">Current Step</div>
            <div className="text-xl font-bold">{stepInfo.name}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-700">
          <button
            onClick={() => setActiveTab("current")}
            className={`pb-3 px-4 font-semibold transition-colors relative ${
              activeTab === "current"
                ? "text-cyan-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>Step Saat Ini</span>
            </div>
            {activeTab === "current" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500" />
            )}
          </button>

          {completedSteps.length > 0 && (
            <button
              onClick={() => setActiveTab("history")}
              className={`pb-3 px-4 font-semibold transition-colors relative ${
                activeTab === "history"
                  ? "text-purple-400"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-2">
                <History className="w-5 h-5" />
                <span>Riwayat Prompt</span>
                <span className="bg-purple-500/20 text-purple-400 text-xs px-2 py-0.5 rounded-full">
                  {completedSteps.length}
                </span>
              </div>
              {activeTab === "history" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500" />
              )}
            </button>
          )}
        </div>

        {/* Current Step Tab */}
        {activeTab === "current" && (
          <div>
            {/* Step Info */}
            <div className={`card mb-6 border-l-4 ${stepInfo.borderColor}`}>
              <div className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-lg ${stepInfo.bgColor} flex items-center justify-center flex-shrink-0`}
                >
                  {stepInfo.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">
                    STEP {currentStep}: {stepInfo.name}
                  </h3>
                  <p className="text-gray-400">{stepInfo.description}</p>
                </div>
              </div>
            </div>

            {/* Prompt Box */}
            <div className="card-glow mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-500" />
                  <h3 className="text-xl font-bold">Prompt untuk AI</h3>
                </div>
                <button
                  onClick={() => handleCopy()}
                  className="btn btn-outline"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Prompt</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-gray-950 rounded-lg p-6 border border-cyan-500/30 max-h-96 overflow-y-auto">
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono">
                  {prompt}
                </pre>
              </div>
            </div>

            {/* Instructions */}
            <div className="card bg-cyan-500/10 border-cyan-500/30 mb-6">
              <h4 className="font-bold text-cyan-400 mb-3">
                💡 Cara Menggunakan:
              </h4>

              <ol className="space-y-3 text-sm text-gray-300">
                <li className="flex gap-3">
                  <span className="font-bold text-cyan-400 flex-shrink-0">
                    1.
                  </span>
                  <span>
                    Copy prompt di atas dengan klik tombol{" "}
                    <strong className="text-white">"Copy Prompt"</strong>
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-cyan-400 flex-shrink-0">
                    2.
                  </span>
                  <span>
                    <strong className="text-cyan-400">
                      Paste langsung ke chat Antigravity
                    </strong>{" "}
                    (AI assistant ini)
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-cyan-400 flex-shrink-0">
                    3.
                  </span>
                  <span>
                    Antigravity akan generate code lengkap dan create files
                    untuk Anda
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-cyan-400 flex-shrink-0">
                    4.
                  </span>
                  <span>
                    Setelah selesai, klik{" "}
                    <strong className="text-white">
                      "Tandai Step Selesai"
                    </strong>{" "}
                    di bawah untuk lanjut ke step berikutnya
                  </span>
                </li>
              </ol>

              <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <p className="text-sm text-blue-300">
                  <strong>💡 Tips:</strong> Antigravity akan langsung membuat
                  file-file yang diperlukan. Anda tidak perlu copy-paste hasil
                  manual!
                </p>
              </div>
            </div>

            {/* Notes Section */}
            <div className="card mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <StickyNote className="w-5 h-5 text-cyan-500" />
                  Catatan (Opsional)
                </h4>
                <button
                  onClick={() => setShowNoteInput(!showNoteInput)}
                  className="text-sm text-cyan-400 hover:text-cyan-300"
                >
                  {showNoteInput ? "Tutup" : "+ Tambah Catatan"}
                </button>
              </div>

              {showNoteInput && (
                <div className="mb-4">
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="input min-h-[100px] mb-2"
                    placeholder="Tulis catatan untuk step ini..."
                  />
                  <button onClick={handleAddNote} className="btn btn-secondary">
                    <Save className="w-4 h-4" />
                    <span>Simpan Catatan</span>
                  </button>
                </div>
              )}

              {/* Display existing notes */}
              {project.notes[`step${currentStep}`]?.length > 0 && (
                <div className="space-y-2">
                  {project.notes[`step${currentStep}`].map((n, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-800/50 rounded-lg p-3 text-sm"
                    >
                      <div className="text-gray-400 text-xs mb-1">
                        {new Date(n.timestamp).toLocaleString("id-ID")}
                      </div>
                      <div>{n.text}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => onNavigate("projects")}
                className="btn btn-secondary flex-1"
              >
                Simpan & Keluar
              </button>
              <button
                onClick={handleComplete}
                className="btn btn-primary flex-1"
              >
                <Check className="w-5 h-5" />
                <span>✅ Tandai Step Selesai & Lanjut</span>
              </button>
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === "history" && (
          <div className="grid md:grid-cols-4 gap-6">
            {/* Step List */}
            <div className="md:col-span-1">
              <div className="card">
                <h3 className="font-bold mb-4">Step yang Selesai</h3>
                <div className="space-y-2">
                  {completedSteps.map((step) => {
                    const info = getStepInfo(step);
                    return (
                      <button
                        key={step}
                        onClick={() => setSelectedHistoryStep(step)}
                        className={`w-full text-left p-3 rounded-lg transition-all ${
                          selectedHistoryStep === step
                            ? "bg-purple-500/20 border border-purple-500/50"
                            : "bg-gray-800/50 hover:bg-gray-800 border border-transparent"
                        }`}
                      >
                        <div className="text-sm font-semibold mb-1">
                          Step {step}
                        </div>
                        <div className="text-xs text-gray-400">{info.name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Prompt Display */}
            <div className="md:col-span-3">
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">
                      Step {selectedHistoryStep}:{" "}
                      {getStepInfo(selectedHistoryStep).name}
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">
                      Diselesaikan:{" "}
                      {project.results[`step${selectedHistoryStep}`]}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      handleCopy(getStepPrompt(selectedHistoryStep, project))
                    }
                    className="btn btn-outline"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="bg-gray-950 rounded-lg p-6 border border-purple-500/30 max-h-[600px] overflow-y-auto">
                  <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono">
                    {getStepPrompt(selectedHistoryStep, project)}
                  </pre>
                </div>

                {/* Notes for this step */}
                {project.notes[`step${selectedHistoryStep}`]?.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <StickyNote className="w-4 h-4 text-purple-400" />
                      Catatan
                    </h4>
                    <div className="space-y-2">
                      {project.notes[`step${selectedHistoryStep}`].map(
                        (n, idx) => (
                          <div
                            key={idx}
                            className="bg-gray-800/50 rounded-lg p-3 text-sm"
                          >
                            <div className="text-gray-400 text-xs mb-1">
                              {new Date(n.timestamp).toLocaleString("id-ID")}
                            </div>
                            <div>{n.text}</div>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
