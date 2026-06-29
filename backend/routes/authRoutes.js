const express = require("express");
const router = express.Router();

const {
  register,
  login,
  updateProfile, // Add this import
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.put("/update-profile", updateProfile); // Add this put endpoint

module.exports = router;
