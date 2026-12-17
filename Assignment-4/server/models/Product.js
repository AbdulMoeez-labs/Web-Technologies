// shape of one product in the database (same fields as A3 products.json)
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // e.g. "men-polos-1", used in product.html?id=
  name: { type: String, required: true },
  section: { type: String, required: true, enum: ["men", "women", "kids"] },
  category: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  oldPrice: { type: Number, required: true, min: 0 },
  image: { type: String, required: true },
  detailImage: { type: String, required: true },
  description: { type: String, default: "" },
  sizes: { type: [String], default: [] },
  featured: { type: Boolean, default: false }
});

module.exports = mongoose.model("Product", productSchema);
