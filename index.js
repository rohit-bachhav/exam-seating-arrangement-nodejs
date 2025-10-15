const express = require('express');
const path = require('path');
const control = require('./control'); // Use the refactored control.js

const app = express();
const port = 3000;

// Set the view engine to EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, JS, images) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Initialize the routes/controllers
control(app);

// Start the server
app.listen(port, () => {
    console.log(`Server is running successfully on http://localhost:${port}`);
    console.log(`To create your first admin user, navigate to http://localhost:${port}/register`);
});
