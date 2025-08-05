const asyncHandler = require("express-async-handler");
const Client = require("../models/Client");

// @desc    Get all clients
// @route   GET /api/clients
// @access  Private (User)
const getClients = asyncHandler(async (req, res) => {
  const clients = await Client.find({});
  res.json(clients);
});

// @desc    Create a new client
// @route   POST /api/clients
// @access  Private (Admin)
const createClient = asyncHandler(async (req, res) => {
  const { name, contactEmail } = req.body;

  const clientExists = await Client.findOne({ name });
  if (clientExists) {
    res.status(400);
    throw new Error("Client with this name already exists");
  }

  const client = await Client.create({
    name,
    contactEmail,
  });

  if (client) {
    res.status(201).json(client);
  } else {
    res.status(400);
    throw new Error("Invalid client data");
  }
});

// @desc    Get client by ID
// @route   GET /api/clients/:id
// @access  Private (User)
const getClientById = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id);

  if (client) {
    res.json(client);
  } else {
    res.status(404);
    throw new Error("Client not found");
  }
});

// @desc    Update client by ID
// @route   PUT /api/clients/:id
// @access  Private (Admin)
const updateClient = asyncHandler(async (req, res) => {
  const { name, contactEmail } = req.body;

  const client = await Client.findById(req.params.id);

  if (client) {
    client.name = name || client.name;
    client.contactEmail = contactEmail || client.contactEmail;

    const updatedClient = await client.save();
    res.json(updatedClient);
  } else {
    res.status(404);
    throw new Error("Client not found");
  }
});

// @desc    Delete client by ID
// @route   DELETE /api/clients/:id
// @access  Private (Admin)
const deleteClient = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id);

  if (client) {
    await Client.deleteOne({ _id: req.params.id });
    res.json({ message: "Client removed" });
  } else {
    res.status(404);
    throw new Error("Client not found");
  }
});

module.exports = {
  getClients,
  createClient,
  getClientById,
  updateClient,
  deleteClient,
};
