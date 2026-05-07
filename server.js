const express = require('express');
const app = express();

// Home route
app.get('/', (req, res) => {
    res.send("Backend is running successfully!");
});

// Sample API route
app.get('/api', (req, res) => {
    res.json({
        message: "Hello from DevOps Backend API",
        status: "Success"
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});