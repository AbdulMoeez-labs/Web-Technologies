// load products from our api and show them on the page

let allProducts = [];

function getDiscount(product) {
  return Math.round((1 - product.price / product.oldPrice) * 100);
}

// html for one product card
function createCard(product) {
  let link = "product.html?id=" + product.id;

  return `
    <div class="col">
      <article class="product-card">
        <a class="card-wrap d-block" href="${link}">
          <span class="thumb" style="--img:url('${product.image}')">
            <span class="badge-sale">-${getDiscount(product)}%</span>
          </span>
        </a>
        <h3 class="name"><a href="${link}">${product.name}</a></h3>
        <div class="price">
          <span class="now">${formatPrice(product.price)}</span><del>${formatPrice(product.oldPrice)}</del>
        </div>
        <button type="button" class="btn-dark-ess add-to-cart" data-id="${product.id}">Add to Cart</button>
      </article>
    </div>`;
}

// men, women or kids page
function showSection(products, section) {
  let grid = document.getElementById(section + "-grid");
  if (!grid) return;

  let sectionProducts = products.filter(p => p.section == section);

  // get category names without repeating
  let categories = [];
  sectionProducts.forEach(p => {
    if (!categories.includes(p.category)) {
      categories.push(p.category);
    }
  });

  let html = "";
  categories.forEach(category => {
    let cards = sectionProducts
      .filter(p => p.category == category)
      .map(createCard)
      .join("");

    html += `
      <div class="col-12 col-lg-6">
        <h2 class="cat-title">${category}</h2>
        <div class="row row-cols-2 g-3 g-md-4">${cards}</div>
      </div>`;
  });

  grid.innerHTML = html;
}

function showNewArrivals(products) {
  let grid = document.getElementById("new-arrivals");
  if (!grid) return;

  let featured = products.filter(p => p.featured);
  grid.innerHTML = featured.map(createCard).join("");
}

// product.html page, product comes from /api/products/:id
function showProductDetail(product) {
  let box = document.getElementById("product-detail");

  if (!product) {
    box.innerHTML = `<p class="grid-msg error">Product not found. <a href="index.html">Go back to home</a></p>`;
    return;
  }

  document.title = "ESSENTIA | " + product.name;

  let sizeOptions = product.sizes.map(size => `<option>${size}</option>`).join("");
  let sectionName = product.section.charAt(0).toUpperCase() + product.section.slice(1);

  box.innerHTML = `
    <a class="breadcrumbs" href="index.html#${product.section}">&larr; Back to ${sectionName}</a>
    <div class="row g-4 g-lg-5 mt-1">
      <div class="col-12 col-md-6"><span class="thumb" style="--img:url('${product.detailImage}')"></span></div>
      <div class="col-12 col-md-6">
        <p class="breadcrumbs mb-1">${product.category}</p>
        <h1 class="pd-title">${product.name}</h1>
        <p class="pd-price"><span class="now">${formatPrice(product.price)}</span><del>${formatPrice(product.oldPrice)}</del></p>
        <p class="pd-desc">${product.description}</p>
        <p><span class="stock">&#10003; In Stock</span></p>
        <div class="opts"><label>Size<select id="size">${sizeOptions}</select></label></div>
        <div class="pd-actions">
          <input class="qty" id="qty" type="number" min="1" value="1">
          <button type="button" class="btn-dark-ess add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </div>`;
}

// product page asks the server for one product only
async function loadOneProduct() {
  let id = new URLSearchParams(window.location.search).get("id");
  let response = await fetch("/api/products/" + encodeURIComponent(id));

  // 404 means this id is not in the database
  if (response.status == 404) {
    showProductDetail(null);
    return;
  }
  if (!response.ok) {
    throw new Error("Server error " + response.status);
  }

  let product = await response.json();
  allProducts = [product]; // cart.js looks for the product here
  showProductDetail(product);
}

// home page asks the server for all products
async function loadAllProducts() {
  let response = await fetch("/api/products");
  if (!response.ok) {
    throw new Error("Server error " + response.status);
  }

  let products = await response.json();
  allProducts = products;

  showNewArrivals(products);
  showSection(products, "men");
  showSection(products, "women");
  showSection(products, "kids");
}

async function loadProducts() {
  try {
    if (document.getElementById("product-detail")) {
      await loadOneProduct();
    } else {
      await loadAllProducts();
    }
  } catch (error) {
    console.log("Error loading products:", error);
    document.querySelectorAll(".grid-msg").forEach(msg => {
      msg.textContent = "Products could not be loaded. Please try again.";
      msg.classList.add("error");
    });
  }
}

loadProducts();
