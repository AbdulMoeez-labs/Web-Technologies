// quantity stepper, qty never goes below 1

let qty = 1;
let price = 1499;

let qtyText = document.getElementById("qty");
let minusBtn = document.getElementById("minus");
let plusBtn = document.getElementById("plus");
let totalText = document.getElementById("total");

// show the new qty and total on the page
function showQty() {
  qtyText.textContent = qty;
  totalText.textContent = "Rs. " + (qty * price).toLocaleString("en-US");

  // minus button is off at 1 so user knows it can't go lower
  minusBtn.disabled = qty == 1;
}

plusBtn.addEventListener("click", function () {
  qty++;
  showQty();
});

minusBtn.addEventListener("click", function () {
  if (qty > 1) {
    qty--;
  }
  showQty();
});

showQty();
