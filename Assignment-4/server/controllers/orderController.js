// placing orders and showing a user's orders
const Order = require("../models/Order");
const Product = require("../models/Product");

// same rules as the checkout form, checked again here because the frontend can be skipped
const namePattern = /^[A-Za-z ]{3,}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const phonePattern = /^(03\d{2}-?\d{7}|\+923\d{9})$/;

// Rs. 299 delivery, free above Rs. 3499 (same as the frontend)
function getShipping(subtotal) {
  if (subtotal == 0 || subtotal > 3499) return 0;
  return 299;
}

// POST /api/orders  (logged in users only)
async function createOrder(req, res) {
  try {
    let items = req.body.items;
    let details = req.body.shippingDetails || {};

    if (!Array.isArray(items) || items.length == 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    let name = (details.name || "").trim();
    let email = (details.email || "").trim();
    let phone = (details.phone || "").trim();
    let address = (details.address || "").trim();

    if (!namePattern.test(name) || !emailPattern.test(email) || !phonePattern.test(phone) || address.length < 10) {
      return res.status(400).json({ message: "Please fill in valid shipping details" });
    }

    // build the order lines using prices from the DATABASE, not from the browser
    let orderItems = [];
    for (let item of items) {
      let qty = Number(item.qty);
      if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
        return res.status(400).json({ message: "Quantity must be between 1 and 20" });
      }

      let product = await Product.findOne({ id: item.id });
      if (!product) {
        return res.status(404).json({ message: "Product not found: " + item.id });
      }

      let size = item.size || "";
      if (product.sizes.length > 0 && !product.sizes.includes(size)) {
        return res.status(400).json({ message: "Please choose a valid size for " + product.name });
      }

      orderItems.push({ productId: product.id, name: product.name, price: product.price, size: size, qty: qty });
    }

    let subtotal = orderItems.reduce((total, item) => total + item.price * item.qty, 0);
    let shippingFee = getShipping(subtotal);

    let order = await Order.create({
      user: req.userId, // set by the auth middleware
      items: orderItems,
      shippingDetails: { name: name, email: email, phone: phone, address: address },
      subtotal: subtotal,
      shippingFee: shippingFee,
      total: subtotal + shippingFee
    });

    // 201 = a new order was created
    res.status(201).json({ message: "Order placed", order: order });
  } catch (error) {
    res.status(500).json({ message: "Could not place the order" });
  }
}

// GET /api/orders/my  (logged in users only)
async function getMyOrders(req, res) {
  try {
    // newest first, only this user's orders
    let orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Could not load your orders" });
  }
}

module.exports = { createOrder, getMyOrders };
