// Authentication System (full from read)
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

    // Set current user (keep both auth keys for compatibility)
    localStorage.setItem("currentUser", username);
    localStorage.setItem("currentUserEmail", user.email);
    localStorage.setItem("hackhub_currentUser", username);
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

// Global auth instance
window.auth = new UserAuth();

// Update UI
function updateAuthUI() {
  const currentUser = window.auth.getCurrentUser();
  const authButtons = document.querySelector(".auth-buttons");
  if (authButtons) {
    if (currentUser) {
      authButtons.innerHTML = `
        <span>Welcome, <strong>${currentUser}</strong>!</span>
        <a href="/profile.html">Profile</a>
        <button onclick="window.auth.logout(); location.reload();">Logout</button>
      `;
    } else {
      authButtons.innerHTML = `<button onclick="location.href='/login.html'">Login</button>`;
    }
  }
}

document.addEventListener("DOMContentLoaded", updateAuthUI);
