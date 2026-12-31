export function initializeFormValidation() {
  const forms = [
    {
      form: document.querySelector("#sign-in-form"),
      message: document.querySelector("#signin-message"),
    },
    {
      form: document.querySelector("#sign-up-form"),
      message: document.querySelector("#signup-message"),
    },
  ];

  forms.forEach(({ form, message }) => {
    if (!form || !message) {
      return;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      message.textContent = "";

      if (!form.reportValidity()) {
        return;
      }

      message.textContent =
        "This is a front-end demo. No account information was submitted.";

      form.reset();
    });
  });
}
