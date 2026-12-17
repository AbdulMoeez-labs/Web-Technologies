// account urls, all of these start with /api/auth (set in server.js)
const express = require("express");
const { register } = require("../controllers/authController");

const router = express.Router();

router.post("/register", register); // POST /api/auth/register

module.exports = router;
