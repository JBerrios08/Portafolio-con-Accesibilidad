const form = document.querySelector(".form-container");
const fields = ["name", "email", "message"];

const messages = {
  name: "Escribe tu nombre para enviar el formulario.",
  email: "Escribe un correo electrónico válido.",
  message: "Escribe un mensaje para Jaime.",
};

function showError(field, message) {
  const input = document.getElementById(field);
  const error = document.getElementById(`${field}-error`);

  input.setAttribute("aria-invalid", "true");
  input.setAttribute("aria-describedby", `${field}-error`);
  error.textContent = message;
}

function clearError(field) {
  const input = document.getElementById(field);
  const error = document.getElementById(`${field}-error`);

  input.removeAttribute("aria-invalid");
  input.removeAttribute("aria-describedby");
  error.textContent = "";
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateField(field) {
  const input = document.getElementById(field);
  const value = input.value.trim();

  if (!value) {
    showError(field, messages[field]);
    return false;
  }

  if (field === "email" && !validateEmail(value)) {
    showError(field, messages.email);
    return false;
  }

  clearError(field);
  return true;
}

function handleSubmit(event) {
  event.preventDefault();
  const status = document.querySelector(".form-status");
  const isValid = fields.map(validateField).every(Boolean);

  if (!isValid) {
    status.textContent = "Revisa los campos marcados antes de enviar.";
    document.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  form.reset();
  status.textContent =
    "Mensaje preparado correctamente. Gracias por contactar a Jaime.";
}

form.addEventListener("submit", handleSubmit);
fields.forEach((field) => {
  document
    .getElementById(field)
    .addEventListener("input", () => validateField(field));
});
