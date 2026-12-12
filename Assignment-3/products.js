// load products from json and show them on the page

function formatPrice(price) {
  return "Rs. " + price.toLocaleString("en-US");
}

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

async function loadProducts() {
  try {
    let response = await fetch("products.json");
    if (!response.ok) {
      throw new Error("products.json not found");
    }
    let products = await response.json();

    showNewArrivals(products);
    showSection(products, "men");
    showSection(products, "women");
    showSection(products, "kids");
  } catch (error) {
    console.log("Error loading products:", error);
    document.querySelectorAll(".grid-msg").forEach(msg => {
      msg.textContent = "Products could not be loaded. Please try again.";
      msg.classList.add("error");
    });
  }
}

loadProducts();
