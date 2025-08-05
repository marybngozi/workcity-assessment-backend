const { body, validationResult } = require("express-validator");

// Validation for Signup
const validateSignup = [
  body("name").trim().toLowerCase().notEmpty().withMessage("Name is required"),
  body("email")
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("Please include a valid email"),
  body("password")
    .isLength({ min: 6 })
    .matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{6,}$/, "i")
    .withMessage(
      "Password must be at least 6 characters long and contain at least one uppercase letter, one lowercase letter, and one number"
    ),
];

// Validation for Create Client
const validateCreateClient = [
  body("name")
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage("Client name is required"),
  body("contactEmail")
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("Please include a valid contact email"),
];

// Validation for Create Project
const validateCreateProject = [
  body("name")
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage("Project name is required"),
  body("client").notEmpty().withMessage("Client ID is required"),
  body("status")
    .isIn(["pending", "in-progress", "completed"])
    .withMessage("Invalid project status"),
];

// Middleware to check validation results
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res
      .status(400)
      .json({ code: "VALIDATION_ERROR", errors: errors.array() });
  }
  next();
};

module.exports = {
  validateSignup,
  validateCreateClient,
  validateCreateProject,
  handleValidationErrors,
};
