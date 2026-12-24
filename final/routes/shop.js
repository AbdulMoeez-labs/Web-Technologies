// pages that every visitor can open
const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { productNotFound } = require("../middleware/errors");

const router = express.Router();

// home page
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.render("index", { title: "ESSENTIA | Men's, Women's & Kids' Clothing Online in Pakistan", products });
});

// product page
router.get("/products/:id", async (req, res) => {
  // an id like "abc" would make findById throw an error, so check it first
  if (!mongoose.isValidObjectId(req.params.id)) return productNotFound(req, res);

  const product = await Product.findById(req.params.id);
  if (!product) return productNotFound(req, res); // correct format but not in the database

  res.render("product", { title: "ESSENTIA | " + product.name, product });
});

module.exports = router;
