import { v4 as uuidv4 } from "uuid";

export class ProjectManager {
  constructor(config) {
    this.config = config;
  }

  createProject(projectConfig) {
    const projectId = uuidv4();
    const project = {
      id: projectId,
      config: projectConfig,
      currentStep: 1,
      results: {},
      notes: {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const projects = this.config.get("projects", {});
    projects[projectId] = project;
    this.config.set("projects", projects);

    return projectId;
  }

  getProject(projectId) {
    const projects = this.config.get("projects", {});
    return projects[projectId];
  }

  getAllProjects() {
    const projects = this.config.get("projects", {});
    return Object.values(projects).sort(
      (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
    );
  }

  updateProject(projectId, updates) {
    const projects = this.config.get("projects", {});
    if (projects[projectId]) {
      projects[projectId] = {
        ...projects[projectId],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      this.config.set("projects", projects);
    }
  }

  completeStep(projectId, stepId, result) {
    const project = this.getProject(projectId);
    if (project) {
      project.results[stepId] = result;
      project.currentStep += 1;
      this.updateProject(projectId, project);
    }
  }

  addNote(projectId, stepId, note) {
    const project = this.getProject(projectId);
    if (project) {
      if (!project.notes[stepId]) {
        project.notes[stepId] = [];
      }
      project.notes[stepId].push({
        text: note,
        timestamp: new Date().toISOString(),
      });
      this.updateProject(projectId, project);
    }
  }

  deleteProject(projectId) {
    const projects = this.config.get("projects", {});
    delete projects[projectId];
    this.config.set("projects", projects);
  }
}
