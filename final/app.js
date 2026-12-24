// ESSENTIA store - main server file
require("dotenv").config({ quiet: true }); // reads .env

const express = require("express");
const path = require("path");
const shopRoutes = require("./routes/shop");

const app = express();
const PORT = process.env.PORT || 3000;

// EJS makes the html pages from the views folder
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// css and images come from the public folder
app.use(express.static(path.join(__dirname, "public")));

app.use("/", shopRoutes);

app.listen(PORT, () => console.log("Server running on http://localhost:" + PORT));
