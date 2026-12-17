// order urls, all of these start with /api/orders (set in server.js)
const express = require("express");
const protect = require("../middleware/auth");
const { createOrder, getMyOrders } = require("../controllers/orderController");

const router = express.Router();

// protect runs first, the controller only runs if the token is valid
router.post("/", protect, createOrder);    // POST /api/orders
router.get("/my", protect, getMyOrders);   // GET /api/orders/my

module.exports = router;
