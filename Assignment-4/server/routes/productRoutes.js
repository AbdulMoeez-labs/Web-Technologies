// product urls, all of these start with /api/products (set in server.js)
const express = require("express");
const { getProducts, getProductById } = require("../controllers/productController");

const router = express.Router();

router.get("/", getProducts);        // GET /api/products
router.get("/:id", getProductById);  // GET /api/products/men-polos-1

module.exports = router;
