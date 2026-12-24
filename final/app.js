// ESSENTIA store - main server file
require("dotenv").config({ quiet: true }); // reads .env

const express = require("express");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");
const connectDB = require("./config/db");
const { LOW_STOCK } = require("./config/limits");
const { pageNotFound, errorHandler } = require("./middleware/errors");
const shopRoutes = require("./routes/shop");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 3000;

// the admin login is not safe without these
if (!process.env.ADMIN_PASSWORD || !process.env.SESSION_SECRET) {
  console.log("ADMIN_PASSWORD or SESSION_SECRET is missing in .env");
  process.exit(1);
}

// EJS makes the html pages from the views folder
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// used in the views, 1495 becomes 1,495.00
app.locals.formatPrice = (price) =>
  price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

app.locals.LOW_STOCK = LOW_STOCK;

// css and images come from the public folder
app.use(express.static(path.join(__dirname, "public")));

// turns form data into req.body
app.use(express.urlencoded({ extended: false }));

// remembers the visitor between requests
app.use(session({
  secret: process.env.SESSION_SECRET, // signs the cookie so it can't be faked
  resave: false,
  saveUninitialized: false, // no cookie until something is stored
  cookie: { httpOnly: true, sameSite: "lax" } // httpOnly = JavaScript can't read the cookie
}));
app.use(flash()); // one-time messages, needs the session

// the views use this to show or hide the logout button
app.use((req, res, next) => {
  res.locals.isAdmin = req.session.isAdmin;
  next();
});

app.use("/", shopRoutes);
app.use("/admin", adminRoutes);

app.use(pageNotFound); // no route matched
app.use(errorHandler); // must be last

// connect to the database first, then start the server
connectDB().then(() => {
  app.listen(PORT, () => console.log("Server running on http://localhost:" + PORT));
});
