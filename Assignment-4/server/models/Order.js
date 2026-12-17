// shape of one order in the database
const mongoose = require("mongoose");

// one line of the order (a copy of the product at the time of buying)
const itemSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true }, // our product id, e.g. "men-polos-1"
    name: { type: String, required: true },
    price: { type: Number, required: true },
    size: { type: String, default: "" },
    qty: { type: Number, required: true, min: 1 }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    // which user placed it, ref links it to the User collection
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: { type: [itemSchema], required: true },
    shippingDetails: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true }
    },
    subtotal: { type: Number, required: true },
    shippingFee: { type: Number, required: true },
    total: { type: Number, required: true },
    status: { type: String, default: "Placed" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
