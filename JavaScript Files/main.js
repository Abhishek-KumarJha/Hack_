document.addEventListener("DOMContentLoaded", () => {
  // Show welcome message for 4 seconds
  const welcomeMessage = document.getElementById("welcomeMessage");
  welcomeMessage.style.display = "block";
  setTimeout(() => {
    welcomeMessage.style.display = "none";
  }, 2000);

  const loginModal = document.getElementById("loginModal");
  const signupModal = document.getElementById("signupModal");

  // Open login modal when login button is clicked
  const loginButton = document.querySelector(".btn-login");
  loginButton.addEventListener("click", (e) => {
    e.preventDefault();
    signupModal.style.display = "none"; // Ensure signup modal is hidden
    loginModal.style.display = "flex";
  });

  // Open signup modal when sign up button is clicked
  const signupButton = document.querySelector(".btn-signup");
  signupButton.addEventListener("click", (e) => {
    e.preventDefault();
    loginModal.style.display = "none"; // Ensure login modal is hidden
    signupModal.style.display = "flex";
  });

  // Switch from login modal to signup modal when register link is clicked
  const registerLink = document.getElementById("register-link");
  registerLink.addEventListener("click", (e) => {
    e.preventDefault();
    loginModal.style.display = "none";
    signupModal.style.display = "flex";
  });

  // Close modals when close button is clicked
  const closeButtons = document.querySelectorAll(".close");
  closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      loginModal.style.display = "none";
      signupModal.style.display = "none";
    });
  });

  // Close modals when clicking outside of the modal content
  window.addEventListener("click", (e) => {
    if (e.target === loginModal || e.target === signupModal) {
      loginModal.style.display = "none";
      signupModal.style.display = "none";
    }
  });

  // Theme toggle functionality
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  // Load saved theme from localStorage
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  // Hamburger menu toggle
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  // Smooth scroll to sections and close menu
  const navLinks = document.querySelectorAll("nav ul li a");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      // Close hamburger menu on mobile
      navMenu.classList.remove("active");
      if (href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  // Enhanced hover effects for navigation
  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      link.style.transform = "scale(1.1)";
    });
    link.addEventListener("mouseleave", () => {
      link.style.transform = "scale(1)";
    });
  });
});

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none";
}

function openModal(modalId) {
  document.getElementById(modalId).style.display = "flex";
}
