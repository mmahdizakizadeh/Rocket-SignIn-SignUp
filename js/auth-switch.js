export function initializeAuthSwitch() {
  const container = document.querySelector(".container");
  const signInButton = document.querySelector("#sign-in-btn");
  const signUpButton = document.querySelector("#sign-up-btn");

  if (!container || !signInButton || !signUpButton) {
    return;
  }

  signUpButton.addEventListener("click", () => {
    container.classList.add("sign-up-mode");
  });

  signInButton.addEventListener("click", () => {
    container.classList.remove("sign-up-mode");
  });
}
