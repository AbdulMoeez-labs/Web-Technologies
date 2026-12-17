// register and login
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

// POST /api/auth/register
async function register(req, res) {
  try {
    let name = (req.body.name || "").trim();
    let email = (req.body.email || "").trim().toLowerCase();
    let password = req.body.password || "";

    // 400 = the data sent is wrong
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }
    if (!emailPattern.test(email)) {
      return res.status(400).json({ message: "Please enter a valid email" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    // 409 = conflict, this email already has an account
    let existing = await User.findOne({ email: email });
    if (existing) {
      return res.status(409).json({ message: "An account with this email already exists" });
    }

    // turn the password into a hash (10 = salt rounds, how slow/strong it is)
    let hashedPassword = await bcrypt.hash(password, 10);

    let user = await User.create({ name: name, email: email, password: hashedPassword });

    // 201 = something new was created, we never send the password back
    res.status(201).json({
      message: "Account created",
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: "Could not create account" });
  }
}

// POST /api/auth/login
async function login(req, res) {
  try {
    let email = (req.body.email || "").trim().toLowerCase();
    let password = req.body.password || "";

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // 401 = not allowed in, same message for both cases so nobody can guess which emails exist
    let user = await User.findOne({ email: email });
    if (!user) {
      return res.status(401).json({ message: "Wrong email or password" });
    }

    // hash the typed password and compare it with the saved hash
    let match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Wrong email or password" });
    }

    // token = signed "entry pass" with the user's id inside, valid for 1 day
    let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.status(200).json({
      message: "Logged in",
      token: token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: "Could not log in" });
  }
}

module.exports = { register, login };
