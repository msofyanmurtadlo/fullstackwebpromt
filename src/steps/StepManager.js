import { Step1Architecture } from "./Step1Architecture.js";
import { Step2CoreBackend } from "./Step2CoreBackend.js";
import { Step3UIComponents } from "./Step3UIComponents.js";
import { Step4Features } from "./Step4Features.js";
import { Step5Refactoring } from "./Step5Refactoring.js";
import { Step6Documentation } from "./Step6Documentation.js";

export class StepManager {
  constructor() {
    this.steps = [
      new Step1Architecture(),
      new Step2CoreBackend(),
      new Step3UIComponents(),
      new Step4Features(),
      new Step5Refactoring(),
      new Step6Documentation(),
    ];
  }

  getAllSteps() {
    return this.steps;
  }

  getStep(stepNumber) {
    return this.steps[stepNumber - 1];
  }

  getStepById(stepId) {
    return this.steps.find((step) => step.id === stepId);
  }
}
