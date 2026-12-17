// ESSENTIA backend - main server file
require("dotenv").config({ quiet: true }); // reads PORT, MONGO_URI and JWT_SECRET from .env

const express = require("express");
const path = require("path");
const connectDB = require("./config/db");
const logger = require("./middleware/logger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// middleware (runs for every request, top to bottom)
app.use(logger);          // our custom logger
app.use(express.json());  // turns JSON body into req.body

// serve the frontend (html, css, js, images) from the client folder
app.use(express.static(path.join(__dirname, "..", "client")));

// api routes
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// any other /api url that did not match
app.use("/api", notFound);

// errors (bad JSON, crashes) always come back as JSON
app.use(errorHandler);

// login tokens can't be made without the secret
if (!process.env.JWT_SECRET) {
  console.log("JWT_SECRET is missing in .env");
  process.exit(1);
}

// connect to MongoDB first, then start listening
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log("Server running on http://localhost:" + PORT));
  })
  .catch((err) => {
    console.log("MongoDB connection failed:", err.message);
    process.exit(1);
  });
