const request = require("supertest");
const app = require("../server");
const mongoose = require("mongoose");
const Project = require("../models/Project");
const Client = require("../models/Client");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

let adminToken;
let projectId;
let clientId;

// Before all tests run
beforeAll(async () => {
  // Connect to a new test database (or reuse the existing one if possible)
  const mongoUri = "mongodb://localhost:27017/test-api-db";
  await mongoose.connect(mongoUri);

  const adminUser = await User.create({
    name: "Admin Test",
    email: "admin@test.com",
    password: "password123",
    role: "admin",
  });
  adminToken = jwt.sign({ id: adminUser._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  // Create a dummy client and project for testing
  const client = await Client.create({
    name: "Project Test Client",
    contactEmail: "projecttest@example.com",
  });
  clientId = client._id;

  const project = await Project.create({
    name: "Initial Test Project",
    description: "This is a project for testing updates.",
    status: "pending",
    client: clientId,
  });
  projectId = project._id;
});

// After all tests are done
afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.connection.close();
});

describe("Project API", () => {
  // Test for updating a project (Admin access)
  it("should update a project when an admin is authenticated", async () => {
    const updateData = {
      name: "Updated Test Project",
      status: "in-progress",
    };

    const res = await request(app)
      .put(`/api/projects/${projectId}`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send(updateData);

    expect(res.statusCode).toEqual(200);
    expect(res.body.name).toEqual("Updated Test Project");
    expect(res.body.status).toEqual("in-progress");
  });

  // Test for unauthorized access
  it("should return 404 for a non-existent project", async () => {
    const nonExistentId = new mongoose.Types.ObjectId(); // Create a random valid ID

    const res = await request(app)
      .put(`/api/projects/${nonExistentId}`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ name: "Fails" });

    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Project not found");
  });
});
