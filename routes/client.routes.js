const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/auth.middleware");
const {
  getClients,
  createClient,
  getClientById,
  updateClient,
  deleteClient,
} = require("../controllers/client.controller");

router.route("/").get(protect, getClients).post(protect, admin, createClient); // Only admins can create clients

router
  .route("/:id")
  .get(protect, getClientById)
  .put(protect, admin, updateClient) // Only admins can update clients
  .delete(protect, admin, deleteClient); // Only admins can delete clients

module.exports = router;
