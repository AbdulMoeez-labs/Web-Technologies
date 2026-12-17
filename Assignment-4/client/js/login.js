// login form: sends email + password to the server, saves the token it gets back

let loginForm = document.getElementById("login-form");
let loginMsg = document.getElementById("form-msg");

// came here from register page, or from checkout without logging in
if (new URLSearchParams(window.location.search).get("registered")) {
  loginMsg.textContent = "Account created! Please log in.";
  loginMsg.className = "form-msg ok";
} else if (getNextPage() == "checkout.html") {
  loginMsg.textContent = "Please log in to place your order.";
  loginMsg.className = "form-msg";
}

// keep ?next= when going to the register page
document.getElementById("register-link").href = "register.html" + window.location.search;

loginForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;

  document.getElementById("email-error").textContent = email ? "" : "Please enter your email.";
  document.getElementById("password-error").textContent = password ? "" : "Please enter your password.";
  if (!email || !password) return;

  let button = document.getElementById("login-btn");
  button.disabled = true;
  button.textContent = "Logging in...";

  try {
    let response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password })
    });
    let data = await response.json();

    if (response.ok) {
      saveLogin(data.token, data.user);
      window.location.href = getNextPage();
      return;
    }

    // 400 or 401, show the server's message
    loginMsg.textContent = data.message;
    loginMsg.className = "form-msg error";
  } catch (error) {
    loginMsg.textContent = "Could not reach the server. Please try again.";
    loginMsg.className = "form-msg error";
  }

  button.disabled = false;
  button.textContent = "Login";
});
