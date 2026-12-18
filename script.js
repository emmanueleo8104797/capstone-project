// 1. Saved Theme Toggle (Persists across pages with localStorage)
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
});

// 2. Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// 3. Contact Form Validation
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name.length < 2) {
      formFeedback.textContent = "Please enter your full name.";
      formFeedback.className = "form-feedback error";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      formFeedback.textContent = "Please enter a valid email address.";
      formFeedback.className = "form-feedback error";
      return;
    }

    if (message.length < 10) {
      formFeedback.textContent = "Please write a message of at least 10 characters.";
      formFeedback.className = "form-feedback error";
      return;
    }

    formFeedback.textContent = `Thanks, ${name}! Your message has been sent.`;
    formFeedback.className = "form-feedback success";
    contactForm.reset(); });
}