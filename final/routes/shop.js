// pages that every visitor can open
const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { PAGE_SIZE } = require("../config/limits");
const { productNotFound } = require("../middleware/errors");

const router = express.Router();

// puts \ before special characters, so "(" is searched as normal text
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const sortOptions = {
  newest: { createdAt: -1, _id: -1 }, // _id decides the order when two are equal
  price_asc: { price: 1, _id: -1 },
  price_desc: { price: -1, _id: -1 }
};

// home page with search, filter, sort and pages
router.get("/", async (req, res) => {
  const q = String(req.query.q || "").trim();
  const category = String(req.query.category || "");
  let sort = String(req.query.sort || "");
  if (!Object.keys(sortOptions).includes(sort)) sort = "newest";

  // build the MongoDB filter from what the user chose
  const filter = {};
  if (q) filter.name = { $regex: escapeRegex(q), $options: "i" }; // i = ignore capital/small
  if (category) filter.category = category;

  const total = await Product.countDocuments(filter);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  // a wrong page number falls back to the first or last page
  let page = parseInt(req.query.page) || 1;
  if (page < 1) page = 1;
  if (page > totalPages) page = totalPages;

  const products = await Product.find(filter)
    .sort(sortOptions[sort])
    .skip((page - 1) * PAGE_SIZE)
    .limit(PAGE_SIZE);

  const categories = await Product.distinct("category");

  // link to another page that keeps the search, category and sort
  const pageLink = (number) =>
    "/?" + new URLSearchParams({ q, category, sort, page: number }) + "#products";

  res.render("index", {
    title: "ESSENTIA | Men's, Women's & Kids' Clothing Online in Pakistan",
    products, categories, total, totalPages, page, q, category, sort, pageLink
  });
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
