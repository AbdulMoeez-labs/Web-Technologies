// email check with regex while the user types

// name@domain.com, ending must be at least 2 letters
let emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

let emailBox = document.getElementById("email");
let msg = document.getElementById("email-msg");

emailBox.addEventListener("input", function () {
  let email = emailBox.value.trim();

  // box is empty so show nothing
  if (email == "") {
    msg.textContent = "";
    msg.className = "msg mt-2";
    emailBox.classList.remove("is-valid", "is-invalid");
    return;
  }

  if (emailPattern.test(email)) {
    msg.textContent = "✓ Valid email address";
    msg.className = "msg mt-2 valid";
    emailBox.classList.remove("is-invalid");
    emailBox.classList.add("is-valid");
  } else {
    msg.textContent = "✗ Please enter a valid email, e.g. ali@gmail.com";
    msg.className = "msg mt-2 invalid";
    emailBox.classList.remove("is-valid");
    emailBox.classList.add("is-invalid");
  }
});
