// run once with "npm run seed" to copy products.json into MongoDB
require("dotenv").config({ quiet: true, path: __dirname + "/../.env" });

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Product = require("../models/Product");
const products = require("./products.json");

async function seed() {
  try {
    await connectDB();
    await Product.deleteMany({}); // clear old products so running it twice does not make copies
    await Product.insertMany(products);
    console.log(products.length + " products added to the database");
  } catch (error) {
    console.log("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
