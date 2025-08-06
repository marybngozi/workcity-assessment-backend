const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const clientRoutes = require("./routes/client.routes");
const projectRoutes = require("./routes/project.routes");
const { notFound, errorHandler } = require("./middleware/error.middleware");

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

app.use(cors("*"));

// Routes
app.get("/", (req, res) => {
  // Basic route for the home page
  res.send("API is running...");
});
app.use("/api/auth", authRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/projects", projectRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

module.exports = app; // Export the app for testing purposes
