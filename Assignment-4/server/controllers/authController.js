// register and login
const bcrypt = require("bcryptjs");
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

module.exports = { register };
