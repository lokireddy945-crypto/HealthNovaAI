// HealthNova AI - Phase 1 frontend interactions
// This file contains browser-side interactions only. No patient data is uploaded or stored.

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    });
  });
}

// FAQ accordion: one answer is open at a time.
document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const currentItem = button.closest(".faq-item");
    const wasOpen = currentItem.classList.contains("active");

    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("active");
      const question = item.querySelector(".faq-question");
      if (question) question.setAttribute("aria-expanded", "false");
    });

    if (!wasOpen) {
      currentItem.classList.add("active");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

// Demo contact form. It validates fields in the browser but does not send or save data.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    formFeedback.textContent =
      "Thank you for your interest. This is a demo form; no message has been sent or stored.";
    contactForm.reset();
  });
}

// Keep the footer year current.
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
