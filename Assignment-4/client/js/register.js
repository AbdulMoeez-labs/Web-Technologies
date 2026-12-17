// register form: checks the fields, then creates the account on the server

let registerForm = document.getElementById("register-form");
let registerMsg = document.getElementById("form-msg");

let namePattern = /^[A-Za-z ]{3,}$/;
let emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function showError(id, message) {
  let input = document.getElementById(id);
  document.getElementById(id + "-error").textContent = message;
  input.classList.toggle("invalid", message != "");
  return message == "";
}

registerForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let confirm = document.getElementById("confirm").value;

  // check everything so all errors show at once
  let results = [
    showError("name", namePattern.test(name) ? "" : "Name should be at least 3 letters (only letters and spaces)."),
    showError("email", emailPattern.test(email) ? "" : "Please enter a valid email, e.g. ali@gmail.com"),
    showError("password", password.length >= 6 ? "" : "Password must be at least 6 characters."),
    showError("confirm", confirm == password && confirm != "" ? "" : "Passwords do not match.")
  ];
  if (results.includes(false)) return;

  let button = document.getElementById("register-btn");
  button.disabled = true;
  button.textContent = "Creating account...";

  try {
    let response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, email: email, password: password })
    });
    let data = await response.json();

    // 201 = created, go to login (keep ?next= so checkout users come back to checkout)
    if (response.status == 201) {
      let next = getNextPage() == "index.html" ? "" : "&next=" + getNextPage();
      window.location.href = "login.html?registered=1" + next;
      return;
    }

    // 400 (bad data) or 409 (email already used)
    registerMsg.textContent = data.message;
    registerMsg.className = "form-msg error";
  } catch (error) {
    registerMsg.textContent = "Could not reach the server. Please try again.";
    registerMsg.className = "form-msg error";
  }

  button.disabled = false;
  button.textContent = "Create Account";
});
