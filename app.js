// Toggle Forms
function showLogin() {
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("signupForm").classList.add("hidden");
}

function showSignup() {
  document.getElementById("signupForm").classList.remove("hidden");
  document.getElementById("loginForm").classList.add("hidden");
}

// Signup Logic
document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("signupName").value.trim();
  let email = document.getElementById("signupEmail").value.trim();
  let password = document.getElementById("signupPassword").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let msg = document.getElementById("signupMsg");

  if (password.length < 6) {
    msg.style.color = "red";
    msg.innerText = "Password must be at least 6 characters";
    return;
  }

  if (password !== confirmPassword) {
    msg.style.color = "red";
    msg.innerText = "Passwords do not match";
    return;
  }

  // Store in localStorage
  let user = { name, email, password };
  localStorage.setItem("user", JSON.stringify(user));

  msg.style.color = "green";
  msg.innerText = "Signup successful!";
});

// Login Logic
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value;
  let msg = document.getElementById("loginMsg");

  let storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    msg.style.color = "red";
    msg.innerText = "No user found. Please signup first.";
    return;
  }

  if (email === storedUser.email && password === storedUser.password) {
    msg.style.color = "green";
    msg.innerText = "Login successful!";
  } else {
    msg.style.color = "red";
    msg.innerText = "Invalid email or password";
  }
});