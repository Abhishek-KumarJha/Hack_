document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if(user && pass){
    localStorage.setItem("currentUser", user);
    document.getElementById("loginMessage").innerText = "Welcome, " + user + "!";
    setTimeout(() => window.location.href = "index.html", 1500);
  } else {
    document.getElementById("loginMessage").innerText = "Invalid credentials!";
  }
});