// admin pages, every url here starts with /admin
const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const requireAdmin = require("../middleware/requireAdmin");
const { productNotFound } = require("../middleware/errors");

const router = express.Router();

// Men, Women, Kids - taken from the model for the drop-down
const categories = Product.schema.path("category").enumValues;

// take only the fields we need from the form
function readForm(req) {
  const { name, price, category, image, description, stock } = req.body || {};
  const data = { name, price, category, image, description };
  if (stock) data.stock = stock; // left empty: new product gets the default 10, old one keeps its stock
  return data;
}

// loads the product for the edit and delete routes, or shows the 404 page
async function findProduct(req, res, next) {
  const { id } = req.params;
  const product = mongoose.isValidObjectId(id) ? await Product.findById(id) : null;
  if (!product) return productNotFound(req, res);
  req.product = product;
  next();
}

// used for both add and edit
function showForm(res, action, heading, product, errors = []) {
  res.render("admin/form", { title: "ESSENTIA | " + heading, heading, action, product, errors, categories });
}

// login form
router.get("/login", (req, res) => {
  res.render("admin/login", { title: "ESSENTIA | Admin Login", errors: req.flash("error") });
});

// check the password
router.post("/login", (req, res) => {
  const { password } = req.body || {};

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).render("admin/login", { title: "ESSENTIA | Admin Login", errors: ["Wrong password"] });
  }

  req.session.isAdmin = true;
  res.redirect("/admin/products");
});

// every route below this line needs a logged in admin
router.use(requireAdmin);

router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => { // removes the session on the server
    if (err) return next(err);
    res.redirect("/admin/login");
  });
});

// table of all products
router.get("/products", async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1, _id: -1 });
  res.render("admin/products", { title: "ESSENTIA | Admin Products", products, messages: req.flash("success") });
});

// empty form for a new product
router.get("/products/new", (req, res) => {
  showForm(res, "/admin/products", "Add Product", {});
});

// save the new product
router.post("/products", async (req, res) => {
  try {
    await Product.create(readForm(req));
  } catch (err) {
    if (err.name !== "ValidationError") throw err; // not the user's mistake, so show the 500 page
    const errors = Object.values(err.errors).map((e) => e.message);
    res.status(422);
    return showForm(res, "/admin/products", "Add Product", req.body || {}, errors);
  }
  req.flash("success", "Product created");
  res.redirect("/admin/products");
});

// form filled with the old values
router.get("/products/:id/edit", findProduct, (req, res) => {
  showForm(res, "/admin/products/" + req.product.id, "Edit Product", req.product);
});

// save the changes
router.post("/products/:id", findProduct, async (req, res) => {
  const data = readForm(req);
  try {
    await new Product(data).validate(); // finds every mistake at once, saves nothing
    await Product.findByIdAndUpdate(req.product.id, data, { runValidators: true });
  } catch (err) {
    if (err.name !== "ValidationError") throw err;
    const errors = Object.values(err.errors).map((e) => e.message);
    res.status(422);
    return showForm(res, "/admin/products/" + req.product.id, "Edit Product", req.body || {}, errors);
  }
  req.flash("success", "Product updated");
  res.redirect("/admin/products");
});

router.post("/products/:id/delete", findProduct, async (req, res) => {
  await Product.findByIdAndDelete(req.product.id);
  req.flash("success", "Product deleted");
  res.redirect("/admin/products");
});

module.exports = router;
