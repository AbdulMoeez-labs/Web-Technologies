// my orders page: asks the server for the logged in user's orders

let ordersList = document.getElementById("orders-list");

function createOrderCard(order) {
  let date = new Date(order.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  let orderNo = order._id.slice(-6).toUpperCase();

  let lines = order.items.map(item => {
    let size = item.size ? " (" + item.size + ")" : "";
    return `<div class="order-line"><span>${item.name}${size} x ${item.qty}</span><span>${formatPrice(item.price * item.qty)}</span></div>`;
  }).join("");

  return `
    <div class="order-card">
      <div class="order-head"><span>Order #${orderNo}</span><span>${date} &middot; ${order.status}</span></div>
      ${lines}
      <div class="order-line"><span>Shipping</span><span>${order.shippingFee == 0 ? "FREE" : formatPrice(order.shippingFee)}</span></div>
      <div class="order-total"><span>Total</span><span>${formatPrice(order.total)}</span></div>
    </div>`;
}

async function loadOrders() {
  if (!getToken()) {
    window.location.href = "login.html?next=orders.html";
    return;
  }

  try {
    let response = await fetch("/api/orders/my", {
      headers: { "Authorization": "Bearer " + getToken() }
    });

    // token missing or expired
    if (response.status == 401) {
      logout();
      window.location.href = "login.html?next=orders.html";
      return;
    }
    if (!response.ok) {
      throw new Error("Server error " + response.status);
    }

    let orders = await response.json();
    if (orders.length == 0) {
      ordersList.innerHTML = `<p class="grid-msg">You have not placed any orders yet. <a href="index.html#home">Start shopping</a></p>`;
      return;
    }
    ordersList.innerHTML = orders.map(createOrderCard).join("");
  } catch (error) {
    ordersList.innerHTML = `<p class="grid-msg error">Your orders could not be loaded. Please try again.</p>`;
  }
}

loadOrders();
