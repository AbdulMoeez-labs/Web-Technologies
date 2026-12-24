// admin pages, every url here starts with /admin
const express = require("express");
const requireAdmin = require("../middleware/requireAdmin");

const router = express.Router();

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

// product list (the table comes in task 6)
router.get("/products", (req, res) => {
  res.render("admin/products", { title: "ESSENTIA | Admin Products" });
});

module.exports = router;
