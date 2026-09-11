// =========================
// Portfolio JavaScript
// =========================

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  // -------------------------
  // Dark Mode + localStorage
  // -------------------------
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
  }

  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    const theme = body.classList.contains("dark-mode") ? "dark" : "light";
    localStorage.setItem("portfolio-theme", theme);

    updateThemeButton();
  });

  function updateThemeButton() {
    const dark = body.classList.contains("dark-mode");
    themeToggle.textContent = dark ? "☀" : "☾";
    themeToggle.setAttribute(
      "aria-label",
      dark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  // -------------------------
  // Mobile Navigation
  // -------------------------
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.textContent = navLinks.classList.contains("open") ? "×" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });

  // -------------------------
  // Project Filtering
  // -------------------------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const noProjects = document.getElementById("noProjects");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const show = filter === "all" || category === filter;

        card.classList.toggle("hidden", !show);

        if (show) visibleCount++;
      });

      noProjects.classList.toggle("hidden", visibleCount !== 0);
    });
  });

  // -------------------------
  // Form Validation
  // -------------------------
  const form = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("nameError")
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError")
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError")
    }
  };

  function showError(field, message) {
    field.input.classList.add("input-error");
    field.error.textContent = message;
  }

  function clearError(field) {
    field.input.classList.remove("input-error");
    field.error.textContent = "";
  }

  function validateForm() {
    let valid = true;

    Object.values(fields).forEach(clearError);

    const name = fields.name.input.value.trim();
    const email = fields.email.input.value.trim();
    const message = fields.message.input.value.trim();

    if (!name) {
      showError(fields.name, "Name is required.");
      valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      showError(fields.email, "Email is required.");
      valid = false;
    } else if (!emailPattern.test(email)) {
      showError(fields.email, "Please enter a valid email address.");
      valid = false;
    }

    if (!message) {
      showError(fields.message, "Message is required.");
      valid = false;
    } else if (message.length < 10) {
      showError(fields.message, "Message must be at least 10 characters.");
      valid = false;
    }

    return valid;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    formMessage.textContent = "";
    formMessage.className = "form-message";

    if (!validateForm()) {
      formMessage.textContent = "Please fix the errors above.";
      formMessage.classList.add("error-message");
      return;
    }

    formMessage.textContent = "Thank you! Your message has been sent successfully.";
    formMessage.classList.add("success");
    form.reset();

    Object.values(fields).forEach(clearError);
  });

  Object.values(fields).forEach((field) => {
    field.input.addEventListener("input", () => {
      clearError(field);
      formMessage.textContent = "";
      formMessage.className = "form-message";
    });
  });

  // -------------------------
  // Project Modal
  // -------------------------
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalDescription = document.getElementById("modalDescription");
  const modalTags = document.getElementById("modalTags");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalLive = document.getElementById("modalLive");

  const projectData = {
    restaurant: {
      title: "Restaurant Website",
      category: "Web Design",
      image: "assets/images/restaurant.svg",
      description:
        "A responsive restaurant website designed to present a menu, gallery and reservation experience in a clean modern interface.",
      tags: ["HTML", "CSS", "JavaScript"],
      features: [
        "Responsive design",
        "Interactive menu",
        "Image gallery",
        "Reservation form"
      ]
    },
    todo: {
      title: "To-Do App",
      category: "Productivity",
      image: "assets/images/todo.svg",
      description:
        "A simple productivity application for managing daily tasks and keeping track of completed work.",
      tags: ["HTML", "CSS", "JavaScript"],
      features: [
        "Add tasks",
        "Delete tasks",
        "Complete tasks",
        "Clean responsive interface"
      ]
    },
    weather: {
      title: "Weather App",
      category: "Weather",
      image: "assets/images/weather.svg",
      description:
        "A weather application that presents city weather information in an easy-to-read responsive dashboard.",
      tags: ["HTML", "CSS", "JavaScript", "API"],
      features: [
        "Search by city",
        "Current temperature",
        "Weather information",
        "Responsive layout"
      ]
    }
  };

  document.querySelectorAll(".project-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".project-card");
      const data = projectData[card.dataset.project];

      modalImage.src = data.image;
      modalImage.alt = `${data.title} preview`;
      modalTitle.textContent = data.title;
      modalCategory.textContent = data.category;
      modalDescription.textContent = data.description;

      modalTags.innerHTML = data.tags
        .map((tag) => `<span>${tag}</span>`)
        .join("");

      modalFeatures.innerHTML = data.features
        .map((feature) => `<li>${feature}</li>`)
        .join("");

      // Replace # with your real deployed project URL when available.
      modalLive.href = "#";

      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    });
  });

  function closeModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
});
