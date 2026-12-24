// pages that every visitor can open
const express = require("express");
const router = express.Router();

// home page
router.get("/", (req, res) => {
  res.render("index", { title: "ESSENTIA | Men's, Women's & Kids' Clothing Online in Pakistan" });
});

// product page (shows the real product from the database in task 3)
router.get("/products/:id", (req, res) => {
  res.render("product", { title: "ESSENTIA | Product Details" });
});

module.exports = router;
