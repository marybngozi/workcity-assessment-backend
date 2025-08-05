const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/auth.controller");
const {
  validateSignup,
  handleValidationErrors,
} = require("../middleware/validation.middleware");

router.post("/signup", validateSignup, handleValidationErrors, signup);
router.post("/login", login);

module.exports = router;
