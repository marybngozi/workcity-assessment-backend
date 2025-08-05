const asyncHandler = require("express-async-handler");
const Project = require("../models/Project");
const { validationResult } = require("express-validator");

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private (User)
const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({}).populate(
    "client",
    "name contactEmail"
  );
  res.json(projects);
});

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private (Admin)
const createProject = asyncHandler(async (req, res) => {
  // We'll add validation here later
  const { name, description, status, client } = req.body;

  const project = await Project.create({
    name,
    description,
    status,
    client,
  });

  if (project) {
    res.status(201).json(project);
  } else {
    res.status(400);
    throw new Error("Invalid project data");
  }
});

// @desc    Get project by ID
// @route   GET /api/projects/:id
// @access  Private (User)
const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id).populate(
    "client",
    "name contactEmail"
  );

  if (project) {
    res.json(project);
  } else {
    res.status(404);
    throw new Error("Project not found");
  }
});

// @desc    Update project by ID
// @route   PUT /api/projects/:id
// @access  Private (Admin)
const updateProject = asyncHandler(async (req, res) => {
  const { name, description, status } = req.body;

  const project = await Project.findById(req.params.id);

  if (project) {
    project.name = name || project.name;
    project.description = description || project.description;
    project.status = status || project.status;

    const updatedProject = await project.save();
    res.json(updatedProject);
  } else {
    res.status(404);
    throw new Error("Project not found");
  }
});

// @desc    Delete project by ID
// @route   DELETE /api/projects/:id
// @access  Private (Admin)
const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    await Project.deleteOne({ _id: req.params.id });
    res.json({ message: "Project removed" });
  } else {
    res.status(404);
    throw new Error("Project not found");
  }
});

// @desc    Get projects by client ID
// @route   GET /api/projects/client/:clientId
// @access  Private (User)
const getProjectsByClient = asyncHandler(async (req, res) => {
  const projects = await Project.find({ client: req.params.clientId });

  if (projects) {
    res.json(projects);
  } else {
    res.status(404);
    throw new Error("No projects found for this client");
  }
});

module.exports = {
  getProjects,
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
  getProjectsByClient,
};
