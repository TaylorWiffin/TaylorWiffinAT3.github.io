// Wait until the page is fully loaded before adding listeners
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const validateBtn = document.getElementById("validateBtn");

  // Add click event to Validate button
  validateBtn.addEventListener("click", () => {
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    alert("All fields are valid!");
  });
});
