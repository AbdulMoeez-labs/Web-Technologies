// account urls, all of these start with /api/auth (set in server.js)
const express = require("express");
const { register, login } = require("../controllers/authController");

const router = express.Router();

router.post("/register", register); // POST /api/auth/register
router.post("/login", login);       // POST /api/auth/login

module.exports = router;
