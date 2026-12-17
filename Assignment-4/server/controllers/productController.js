// what happens when someone asks for products
const Product = require("../models/Product");

// GET /api/products  -> all products
async function getProducts(req, res) {
  try {
    // { _id: 0, __v: 0 } hides mongo's own fields, the frontend uses our "id"
    let products = await Product.find({}, { _id: 0, __v: 0 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Could not load products" });
  }
}

// GET /api/products/:id  -> one product
async function getProductById(req, res) {
  try {
    let product = await Product.findOne({ id: req.params.id }, { _id: 0, __v: 0 });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Could not load product" });
  }
}

module.exports = { getProducts, getProductById };
