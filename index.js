// index.js
const express = require('express');
const inventoryController = require('./controllers/inventory.controller'); // Import the router

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Root endpoint
app.get("/", (req, res) => {
    res.json({"message":"Ok"});
});

// Require and execute the item routes configuration
inventoryController(app);

// Default response for any other request (404)
app.use((req, res) => {
    res.status(404).json({ error: "Endpoint not found" });
});