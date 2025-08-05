const request = require("supertest");
const app = require("../server"); // Import our Express app
const mongoose = require("mongoose");
const Client = require("../models/Client");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

let adminToken;
let userToken;
let clientId;

// Before all tests run, connect to a test database and create a user
beforeAll(async () => {
  // Connect to a new test database
  const mongoUri = "mongodb://localhost:27017/test-api-db";
  await mongoose.connect(mongoUri);

  // Create a test admin user and generate a token
  const adminUser = await User.create({
    name: "Admin Test",
    email: "admin@test.com",
    password: "password123",
    role: "admin",
  });
  adminToken = jwt.sign({ id: adminUser._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  // Create a test regular user and generate a token
  const regularUser = await User.create({
    name: "User Test",
    email: "user@test.com",
    password: "password123",
    role: "user",
  });
  userToken = jwt.sign({ id: regularUser._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
});

// After all tests are done, close the connection and clean up
afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.connection.close();
});

describe("Client API", () => {
  // Test for creating a new client (Admin access)
  it("should create a new client when an admin is authenticated", async () => {
    const newClientData = {
      name: "Test Client",
      contactEmail: "testclient@example.com",
    };

    const res = await request(app)
      .post("/api/clients")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(newClientData);

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("_id");
    expect(res.body.name).toEqual("Test Client");
    clientId = res.body._id; // Save the ID for later tests
  });

  // Test for unauthorized access
  it("should not allow a regular user to create a client", async () => {
    const newClientData = {
      name: "Unauthorized Client",
      contactEmail: "unauthorized@example.com",
    };

    const res = await request(app)
      .post("/api/clients")
      .set("Authorization", `Bearer ${userToken}`)
      .send(newClientData);

    expect(res.statusCode).toEqual(403);
    expect(res.body).toHaveProperty("message", "Not authorized as an admin");
  });
});
