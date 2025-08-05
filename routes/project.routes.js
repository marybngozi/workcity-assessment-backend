const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/auth.middleware");
const {
  getProjects,
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
  getProjectsByClient,
} = require("../controllers/project.controller");
const {
  validateCreateProject,
  handleValidationErrors,
} = require("../middleware/validation.middleware");

router
  .route("/")
  .get(protect, getProjects)
  .post(
    protect,
    admin,
    validateCreateProject,
    handleValidationErrors,
    createProject
  );

router.route("/client/:clientId").get(protect, getProjectsByClient);

router
  .route("/:id")
  .get(protect, getProjectById)
  .put(protect, admin, updateProject)
  .delete(protect, admin, deleteProject);

module.exports = router;
