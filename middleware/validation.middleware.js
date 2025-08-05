const { body, validationResult } = require("express-validator");

// Validation for Signup
const validateSignup = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Please include a valid email"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
];

// Validation for Create Client
const validateCreateClient = [
  body("name").notEmpty().withMessage("Client name is required"),
  body("contactEmail")
    .isEmail()
    .withMessage("Please include a valid contact email"),
];

// Validation for Create Project
const validateCreateProject = [
  body("name").notEmpty().withMessage("Project name is required"),
  body("client").notEmpty().withMessage("Client ID is required"),
  body("status")
    .isIn(["pending", "in-progress", "completed"])
    .withMessage("Invalid project status"),
];

// Middleware to check validation results
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = {
  validateSignup,
  validateCreateClient,
  validateCreateProject,
  handleValidationErrors,
};
