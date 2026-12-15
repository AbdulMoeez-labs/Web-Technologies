// live search on a list of 10 products

let products = [
  "Wireless Headphones",
  "Bluetooth Speaker",
  "Smart Watch",
  "Gaming Mouse",
  "Mechanical Keyboard",
  "USB-C Charger",
  "Power Bank",
  "Laptop Stand",
  "Phone Case",
  "Wired Earphones"
];

let searchBox = document.getElementById("search");
let list = document.getElementById("product-list");
let countText = document.getElementById("result-count");
let noResult = document.getElementById("no-result");

// clear the list and add the given names again
function showProducts(names) {
  list.innerHTML = "";

  names.forEach(function (name) {
    let li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = name;
    list.appendChild(li);
  });

  countText.textContent = "Showing " + names.length + " of " + products.length + " products";

  if (names.length == 0) {
    noResult.classList.remove("d-none");
  } else {
    noResult.classList.add("d-none");
  }
}

// runs every time the text in the box changes
searchBox.addEventListener("input", function () {
  let text = searchBox.value.trim().toLowerCase();

  // small letters on both sides so "mouse" also finds "Mouse"
  let matched = products.filter(function (name) {
    return name.toLowerCase().includes(text);
  });

  showProducts(matched);
});

showProducts(products);
