"use strict";

function initForms() {
  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const status = form.querySelector(".form-status");
      const data = new FormData(form);

      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const message = String(data.get("message") || "").trim();

      if (!name || !email || !phone || !message) {
        status.textContent = "Please complete all required fields.";
        status.className = "form-status is-error";
        return;
      }

      status.textContent = "Sending your enquiry...";
      status.className = "form-status is-success";

      try {
        const response = await fetch("contact.php", {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" }
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to send email.");
        }

        status.textContent = "Your enquiry has been sent successfully.";
        status.className = "form-status is-success";
        form.reset();
      } catch (error) {
        console.error("Contact form email error:", error);
        status.textContent = error.message || "Unable to send email. Please try again.";
        status.className = "form-status is-error";
      }
    });
  });
}

initForms();
