const express = require('express');
const app = express();
const path = require('path');

// Middleware to read JSON body
app.use(express.json());

// Avoid favicon error
app.use('/favicon.ico', express.static(path.join(__dirname, 'favicon.ico')));

// In-memory data storage
const users = [];

/**
 * POST: Add new user
 * URL: http://localhost:3000/user
 */
app.post('/user', (req, res) => {
    const { name, age } = req.body;

    if (!name || !age) {
        return res.status(400).json({ message: 'Name and age are required' });
    }

    const newUser = { name, age };
    users.push(newUser);

    res.status(201).json({
        message: 'User added successfully',
        user: newUser
    });
});

/**
 * GET: View all users (browser-friendly)
 * URL: http://localhost:3000/users
 */
app.get('/users', (req, res) => {
    res.json(users);
});

/**
 * GET: Home route (optional)
 * URL: http://localhost:3000
 */
app.get('/', (req, res) => {
    res.send('Express server is running 🚀. Use /users to view data.');
});

// Start server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
