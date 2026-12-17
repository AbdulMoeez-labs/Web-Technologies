// checkout form validation using regex

let namePattern = /^[A-Za-z ]{3,}$/;
let emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
// 03001234567 or 0300-1234567 or +923001234567
let phonePattern = /^(03\d{2}-?\d{7}|\+923\d{9})$/;
let addressPattern = /^[\s\S]{10,}$/;

// each field with its pattern and error message
let fields = [
  { id: "name", pattern: namePattern, message: "Name should be at least 3 letters (only letters and spaces)." },
  { id: "email", pattern: emailPattern, message: "Please enter a valid email, e.g. ali@gmail.com" },
  { id: "phone", pattern: phonePattern, message: "Please enter a valid phone number, e.g. 0300-1234567 or +923001234567" },
  { id: "address", pattern: addressPattern, message: "Address should be at least 10 characters." }
];

function checkField(field) {
  let input = document.getElementById(field.id);
  let error = document.getElementById(field.id + "-error");
  let value = input.value.trim();

  if (value == "") {
    error.textContent = "This field is required.";
  } else if (!field.pattern.test(value)) {
    error.textContent = field.message;
  } else {
    error.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");
    return true;
  }

  input.classList.remove("valid");
  input.classList.add("invalid");
  return false;
}

function showSummary() {
  let itemsHtml = cart.map(item => {
    let size = item.size ? " (" + item.size + ")" : "";
    return `<div class="summary-item"><span>${item.name}${size} x ${item.qty}</span><span>${formatPrice(item.price * item.qty)}</span></div>`;
  });

  document.getElementById("summary-items").innerHTML = itemsHtml.join("");

  let subtotal = getSubtotal();
  let shipping = getShipping(subtotal);
  document.getElementById("subtotal").textContent = formatPrice(subtotal);
  document.getElementById("shipping").textContent = shipping == 0 ? "FREE" : formatPrice(shipping);
  document.getElementById("total").textContent = formatPrice(subtotal + shipping);

  if (cart.length == 0) {
    document.getElementById("summary-items").innerHTML = `<p class="item-meta mb-2">Your cart is empty.</p>`;
  }
}

// check a field when user leaves it, and again while typing if it was wrong
fields.forEach(field => {
  let input = document.getElementById(field.id);
  input.addEventListener("blur", () => checkField(field));
  input.addEventListener("input", () => {
    if (input.classList.contains("invalid")) checkField(field);
  });
});

document.getElementById("checkout-form").addEventListener("submit", function (e) {
  e.preventDefault();

  // check all fields so every error shows at once
  let results = fields.map(field => checkField(field));
  let allValid = results.every(r => r == true);

  let cartError = document.getElementById("cart-error");
  if (cart.length == 0) {
    cartError.textContent = "Your cart is empty. Add some products first.";
    return;
  }
  cartError.textContent = "";

  if (!allValid) {
    // move to the first wrong field
    document.querySelector(".invalid").focus();
    return;
  }

  // order placed
  let name = document.getElementById("name").value.trim();
  let total = getSubtotal() + getShipping(getSubtotal());
  let orderNo = Math.floor(100000 + Math.random() * 900000);

  document.getElementById("success-text").textContent =
    "Thank you " + name + "! Your order #" + orderNo + " of " + formatPrice(total) + " has been placed. We will contact you soon.";

  document.getElementById("checkout-content").style.display = "none";
  document.getElementById("order-success").style.display = "block";

  cart = [];
  saveCart();
});

showSummary();
