// cart is kept in localStorage so it stays when we go to another page
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// total number of items for the header badge
function updateCartCount() {
  let count = cart.reduce((total, item) => total + item.qty, 0);
  let badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = count;
  }
}

function formatPrice(price) {
  return "Rs. " + price.toLocaleString("en-US");
}

function getSubtotal() {
  return cart.reduce((total, item) => total + item.price * item.qty, 0);
}

// Rs. 299 delivery, free above Rs. 3499
function getShipping(subtotal) {
  if (subtotal == 0 || subtotal > 3499) return 0;
  return 299;
}

function addToCart(product, size, qty) {
  // same product with same size already in cart, so just add to qty
  let existing = cart.find(item => item.id == product.id && item.size == size);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      qty: qty
    });
  }

  saveCart();
  showPopup(product.name);
}

function showPopup(name) {
  let popup = document.getElementById("cart-popup");
  if (!popup) return;
  document.getElementById("popup-text").textContent = name + " has been added to your cart.";
  popup.classList.add("show");
}

function closePopup() {
  document.getElementById("cart-popup").classList.remove("show");
}

// buttons are made by javascript, so listen on the whole document
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-to-cart")) {
    let product = allProducts.find(p => p.id == e.target.dataset.id);
    if (!product) return;

    // size and qty boxes are only on product page
    let size = "";
    let qty = 1;
    let sizeBox = document.getElementById("size");
    let qtyBox = document.getElementById("qty");

    if (sizeBox) size = sizeBox.value;
    else if (product.sizes.length > 0) size = product.sizes[0]; // card button: first size, the server needs a valid size
    if (qtyBox) qty = parseInt(qtyBox.value);
    if (isNaN(qty) || qty < 1) qty = 1;

    addToCart(product, size, qty);
  }

  if (e.target.classList.contains("popup-close")) {
    closePopup();
  }
});

updateCartCount();
