// lab 4: a small express server with one api route

const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// hardcoded products (no database in this lab)
let products = [
  { id: 1, name: "Wireless Headphones", category: "Audio", price: 4500, inStock: true },
  { id: 2, name: "Bluetooth Speaker", category: "Audio", price: 3200, inStock: true },
  { id: 3, name: "Smart Watch", category: "Wearables", price: 7800, inStock: false },
  { id: 4, name: "Gaming Mouse", category: "Accessories", price: 2100, inStock: true },
  { id: 5, name: "Mechanical Keyboard", category: "Accessories", price: 6500, inStock: true },
  { id: 6, name: "Power Bank", category: "Chargers", price: 2800, inStock: false }
];

// the html, css and js for the page are in the public folder
app.use(express.static(path.join(__dirname, "public")));

// the one api route
app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
