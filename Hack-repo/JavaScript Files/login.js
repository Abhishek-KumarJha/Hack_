document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const emailInput = document.getElementById("email");
      const passwordInput = document.getElementById("password");

      const email = emailInput.value;
      const password = passwordInput.value;

      if (email && password) {
        // Mock login success
        alert(`Login successful for ${email}! Redirecting...`);
        // Save mock session
        localStorage.setItem(
          "hackhub_user",
          JSON.stringify({ email: email, name: email.split("@")[0] }),
        );
        window.location.href = "challenges.html";
      } else {
        alert("Please enter both email and password.");
      }
    });
  }

  const guestBtn = document.querySelector(".guest-btn");
  if (guestBtn) {
    guestBtn.addEventListener("click", function () {
      localStorage.setItem(
        "hackhub_user",
        JSON.stringify({ email: "guest@example.com", name: "Guest" }),
      );
      window.location.href = "challenges.html";
    });
  }
});
