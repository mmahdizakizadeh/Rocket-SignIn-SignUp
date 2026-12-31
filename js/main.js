import { initializeAuthSwitch } from "./auth-switch.js";
import { initializeFormValidation } from "./form-validation.js";

function initializeApp() {
  initializeAuthSwitch();
  initializeFormValidation();
}

document.addEventListener("DOMContentLoaded", initializeApp);
