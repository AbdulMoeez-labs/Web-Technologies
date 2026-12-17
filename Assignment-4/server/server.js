// ESSENTIA backend - main server file
require("dotenv").config({ quiet: true }); // reads PORT and MONGO_URI from .env

const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 5000;

// lets us read JSON sent in a request body (req.body)
app.use(express.json());

// test route to check the server is alive
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "not connected" });
});

// connect to MongoDB first, then start listening
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log("Server running on http://localhost:" + PORT));
  })
  .catch((err) => {
    console.log("MongoDB connection failed:", err.message);
    process.exit(1);
  });
