// Load environment variables from .env file
const dotenv = require("dotenv");
dotenv.config();

module.exports = {
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27018/rest-api-db",
  MONGO_URI_TEST:
    process.env.MONGO_URI_TEST || "mongodb://localhost:27018/test-api-db",
  JWT_SECRET: process.env.JWT_SECRET || "randomsecretkey",
  NODE_ENV: process.env.NODE_ENV || "development",
};
