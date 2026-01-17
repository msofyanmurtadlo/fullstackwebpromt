import { useState, useEffect } from "react";
import { ProjectContext } from "./ProjectContextDefinition";

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("fullstack-projects");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("fullstack-projects", JSON.stringify(projects));
  }, [projects]);

  const createProject = (projectData) => {
    const newProject = {
      id: Date.now().toString(),
      ...projectData,
      currentStep: 1,
      results: {},
      notes: {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProjects([...projects, newProject]);
    return newProject;
  };

  const updateProject = (projectId, updates) => {
    setProjects(
      projects.map((p) =>
        p.id === projectId
          ? { ...p, ...updates, updatedAt: new Date().toISOString() }
          : p,
      ),
    );
  };

  const deleteProject = (projectId) => {
    setProjects(projects.filter((p) => p.id !== projectId));
  };

  const completeStep = (projectId, stepId, result) => {
    setProjects(
      projects.map((p) => {
        if (p.id === projectId) {
          return {
            ...p,
            results: { ...p.results, [stepId]: result },
            currentStep: p.currentStep + 1,
            updatedAt: new Date().toISOString(),
          };
        }
        return p;
      }),
    );
  };

  const addNote = (projectId, stepId, note) => {
    setProjects(
      projects.map((p) => {
        if (p.id === projectId) {
          const stepNotes = p.notes[stepId] || [];
          return {
            ...p,
            notes: {
              ...p.notes,
              [stepId]: [
                ...stepNotes,
                { text: note, timestamp: new Date().toISOString() },
              ],
            },
            updatedAt: new Date().toISOString(),
          };
        }
        return p;
      }),
    );
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        createProject,
        updateProject,
        deleteProject,
        completeStep,
        addNote,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};
