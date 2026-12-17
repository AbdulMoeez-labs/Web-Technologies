// shows the cart items on cart.html and updates totals

function renderCart() {
  let emptyBox = document.getElementById("cart-empty");
  let content = document.getElementById("cart-content");

  if (cart.length == 0) {
    emptyBox.style.display = "block";
    content.style.display = "none";
    updateCartCount();
    return;
  }

  emptyBox.style.display = "none";
  content.style.display = "flex";

  // make html for every item
  let itemsHtml = cart.map((item, index) => {
    let sizeText = item.size ? "Size: " + item.size + " | " : "";
    return `
      <div class="cart-item">
        <div class="item-info">
          <a href="product.html?id=${item.id}"><span class="thumb" style="--img:url('${item.image}')"></span></a>
          <div>
            <p class="item-name">${item.name}</p>
            <p class="item-meta">${sizeText}${formatPrice(item.price)} each</p>
            <button type="button" class="remove-item" data-index="${index}">Remove</button>
          </div>
        </div>
        <div class="qty-control">
          <button type="button" class="qty-minus" data-index="${index}" ${item.qty == 1 ? "disabled" : ""}>&minus;</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-plus" data-index="${index}">+</button>
        </div>
        <div class="line-total">${formatPrice(item.price * item.qty)}</div>
      </div>`;
  });

  document.getElementById("cart-items").innerHTML = itemsHtml.join("");

  // totals
  let itemCount = cart.reduce((total, item) => total + item.qty, 0);
  let subtotal = getSubtotal();
  let shipping = getShipping(subtotal);

  document.getElementById("item-count").textContent = itemCount;
  document.getElementById("subtotal").textContent = formatPrice(subtotal);
  document.getElementById("shipping").textContent = shipping == 0 ? "FREE" : formatPrice(shipping);
  document.getElementById("total").textContent = formatPrice(subtotal + shipping);

  let note = document.getElementById("ship-note");
  if (shipping == 0) {
    note.textContent = "You got free shipping!";
  } else {
    note.textContent = "Add " + formatPrice(3500 - subtotal) + " more for free shipping.";
  }

  updateCartCount();
}

document.getElementById("cart-items").addEventListener("click", function (e) {
  let index = e.target.dataset.index;
  if (index == undefined) return;

  if (e.target.classList.contains("qty-plus")) {
    cart[index].qty++;
  }

  if (e.target.classList.contains("qty-minus") && cart[index].qty > 1) {
    cart[index].qty--;
  }

  if (e.target.classList.contains("remove-item")) {
    cart = cart.filter((item, i) => i != index);
  }

  saveCart();
  renderCart();
});

document.getElementById("clear-cart").addEventListener("click", function () {
  if (confirm("Remove all items from your cart?")) {
    cart = [];
    saveCart();
    renderCart();
  }
});

renderCart();
