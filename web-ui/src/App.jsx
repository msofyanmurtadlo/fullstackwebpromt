import { useState } from "react";
import HomePage from "./pages/HomePage";
import NewProjectPage from "./pages/NewProjectPage";
import AllProjectsPage from "./pages/AllProjectsPage";
import StepPage from "./pages/StepPage";
import { ProjectProvider } from "./context/ProjectContext";
import { useProjects } from "./hooks/useProjects";

function AppContent() {
  const [currentPage, setCurrentPage] = useState("home");
  // Store just the ID, lookup the full object from context to stay fresh
  const [currentProjectId, setCurrentProjectId] = useState(null);

  const { projects } = useProjects();

  // Derived state: get the fresh project object
  const currentProject = projects.find((p) => p.id === currentProjectId);

  // Also track currentStep locally for UI navigation, defaulting to project's step
  const [viewStep, setViewStep] = useState(1);

  // Removed useEffect causing cascading renders
  // viewStep is initialized in navigateTo and updated in onStepComplete

  const navigateTo = (page, project = null) => {
    setCurrentPage(page);
    if (project) {
      setCurrentProjectId(project.id);
      setViewStep(project.currentStep || 1);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={navigateTo} />;
      case "new-project":
        return (
          <NewProjectPage
            onNavigate={navigateTo}
            onProjectCreated={(project) => {
              setCurrentProjectId(project.id);
              setCurrentPage("step");
            }}
          />
        );
      case "projects-ongoing":
        return (
          <AllProjectsPage
            initialTab="ongoing"
            onNavigate={navigateTo}
            onSelectProject={(project) => {
              setCurrentProjectId(project.id);
              setCurrentPage("step");
            }}
          />
        );
      case "projects-completed":
        return (
          <AllProjectsPage
            initialTab="completed"
            onNavigate={navigateTo}
            onSelectProject={(project) => {
              setCurrentProjectId(project.id);
              // Kalau project sudah selesai, view step terakhir (6)
              setViewStep(Math.min(project.currentStep, 6));
              setCurrentPage("step");
            }}
          />
        );
      case "step":
        if (!currentProject) return <HomePage onNavigate={navigateTo} />;

        return (
          <StepPage
            project={currentProject} // Pass the fresh project object!
            currentStep={viewStep}
            onNavigate={navigateTo}
            onStepComplete={(step) => {
              // Local view update immediate, context update happens inside StepPage
              const nextStep = step + 1;
              setViewStep(nextStep);
              if (nextStep > 6) {
                setCurrentPage("home");
              }
            }}
          />
        );
      default:
        return <HomePage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">{renderPage()}</div>
    </div>
  );
}

function App() {
  return (
    <ProjectProvider>
      <AppContent />
    </ProjectProvider>
  );
}

export default App;
