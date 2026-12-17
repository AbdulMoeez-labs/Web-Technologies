// get the products from our api and show them as cards

let list = document.getElementById("product-list");
let statusText = document.getElementById("status");

// make one bootstrap card for a product
function createCard(product) {
  let col = document.createElement("div");
  col.className = "col";

  let card = document.createElement("div");
  card.className = "card h-100 product-card";

  let body = document.createElement("div");
  body.className = "card-body";

  let name = document.createElement("h2");
  name.className = "h5 card-title";
  name.textContent = product.name;

  let category = document.createElement("p");
  category.className = "text-muted small mb-2";
  category.textContent = product.category;

  let price = document.createElement("p");
  price.className = "fw-bold mb-2";
  price.textContent = "Rs. " + product.price.toLocaleString("en-US");

  let stock = document.createElement("span");
  stock.className = product.inStock ? "badge bg-success" : "badge bg-secondary";
  stock.textContent = product.inStock ? "In Stock" : "Out of Stock";

  body.append(name, category, price, stock);
  card.appendChild(body);
  col.appendChild(card);
  return col;
}

async function loadProducts() {
  try {
    let response = await fetch("/api/products");
    if (!response.ok) {
      throw new Error("Server sent status " + response.status);
    }

    let products = await response.json();

    products.forEach(function (product) {
      list.appendChild(createCard(product));
    });

    statusText.textContent = products.length + " products loaded from the server.";
  } catch (error) {
    console.log("Error:", error);
    statusText.textContent = "Products could not be loaded. Is the server running?";
    statusText.className = "text-danger";
  }
}

loadProducts();
