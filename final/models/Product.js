// shape and rules of one product in the database
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    price: { type: Number, cast: "Price must be a number", required: [true, "Price is required"], min: [0, "Price cannot be below 0"] },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: { values: ["Men", "Women", "Kids"], message: "Category must be Men, Women or Kids" }
    },
    image: { type: String },
    description: { type: String },
    stock: { type: Number, cast: "Stock must be a number", min: [0, "Stock cannot be below 0"], default: 10 }
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model("Product", productSchema);
