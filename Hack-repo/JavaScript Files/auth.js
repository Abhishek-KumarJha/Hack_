// Authentication System
console.log("Auth script loaded");

// User database (using localStorage)
class UserAuth {
  constructor() {
    this.loadUsers();
  }

  loadUsers() {
    this.users = JSON.parse(localStorage.getItem("users")) || {
      testuser: {
        password: "test123",
        email: "test@example.com",
        joinDate: new Date().toISOString(),
      },
      demo: {
        password: "demo123",
        email: "demo@example.com",
        joinDate: new Date().toISOString(),
      },
    };
  }

  saveUsers() {
    localStorage.setItem("users", JSON.stringify(this.users));
  }

  register(username, email, password) {
    if (!username || !email || !password) {
      return { success: false, message: "All fields are required!" };
    }

    if (this.users[username]) {
      return { success: false, message: "Username already exists!" };
    }

    if (password.length < 6) {
      return {
        success: false,
        message: "Password must be at least 6 characters!",
      };
    }

    // Add new user
    this.users[username] = {
      password: password,
      email: email,
      joinDate: new Date().toISOString(),
      points: 0,
      challengesSolved: [],
    };

    this.saveUsers();
    return { success: true, message: "Registration successful!" };
  }

  login(username, password) {
    if (!username || !password) {
      return { success: false, message: "Username and password are required!" };
    }

    const user = this.users[username];
    if (!user) {
      return { success: false, message: "Username not found!" };
    }

    if (user.password !== password) {
      return { success: false, message: "Invalid password!" };
    }

    // Set current user
    localStorage.setItem("currentUser", username);
    localStorage.setItem("currentUserEmail", user.email);
    return { success: true, message: "Login successful!" };
  }

  logout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("currentUserEmail");
  }

  getCurrentUser() {
    return localStorage.getItem("currentUser");
  }

  isLoggedIn() {
    return !!this.getCurrentUser();
  }
}

// Initialize authentication
const auth = new UserAuth();

// Handle login form submission
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      const messageEl = document.getElementById("loginMessage");

      const result = auth.login(username, password);

      if (result.success) {
        messageEl.innerHTML = `<span style="color: green;">${result.message}</span>`;
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1500);
      } else {
        messageEl.innerHTML = `<span style="color: red;">${result.message}</span>`;
      }
    });
  }

  // Handle registration form submission (in modals)
  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const username = document.getElementById("register-username").value;
      const email = document.getElementById("register-email").value;
      const password = document.getElementById("register-password").value;

      const result = auth.register(username, email, password);

      if (result.success) {
        alert(result.message);
        auth.login(username, password);
        closeModal("signupModal");
        window.location.reload();
      } else {
        alert(result.message);
      }
    });
  }

  // Update UI based on login status
  updateAuthUI();
});

// Update UI based on authentication status
function updateAuthUI() {
  const currentUser = auth.getCurrentUser();
  const authButtons = document.querySelector(".auth-buttons");

  if (authButtons) {
    if (currentUser) {
      authButtons.innerHTML = `
        <span style="color: white; margin-right: 15px;">Welcome, <strong>${currentUser}</strong>!</span>
        <a href="#" class="btn-logout" onclick="logoutUser(event)">Logout</a>
      `;
    } else {
      authButtons.innerHTML = `
        <a href="#" class="btn-login" onclick="openModal('loginModal')">Login</a>
        <a href="#" class="btn-signup" onclick="openModal('signupModal')">Sign Up</a>
      `;
    }
  }
}

// Logout function
function logoutUser(event) {
  event.preventDefault();
  auth.logout();
  alert("Logged out successfully!");
  window.location.reload();
}

// Login modal handler
document.addEventListener("DOMContentLoaded", function () {
  const loginFormModal = document.getElementById("login-form");

  if (loginFormModal) {
    loginFormModal.addEventListener("submit", function (e) {
      e.preventDefault();

      const username = document.getElementById("login-username").value;
      const password = document.getElementById("login-password").value;

      const result = auth.login(username, password);

      if (result.success) {
        alert(result.message);
        closeModal("loginModal");
        updateAuthUI();
      } else {
        alert(result.message);
      }
    });
  }
});
