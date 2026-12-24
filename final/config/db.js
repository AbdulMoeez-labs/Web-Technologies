// connects to MongoDB, used by app.js and seed.js
const mongoose = require("mongoose");

async function connectDB() {
  try {
    // wait 5 seconds at most if MongoDB is not running
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("Connected to MongoDB");
  } catch (error) {
    console.log("Could not connect to MongoDB:", error.message);
    process.exit(1); // stop the process
  }
}

module.exports = connectDB;
