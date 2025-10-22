const express = require("express");
const router = express.Router();
const authMiddelware = require("../middleware/authMiddleware");
// Import controller functions
const { register, login, checkUser } = require("../controller/controller");

// Register route
router.post("/register", register);

// Login route
router.post("/login", login);

// Check user route
router.get("/check", authMiddelware, checkUser);

module.exports = router;
