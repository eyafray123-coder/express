
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Custom middleware: check working hours
function workingHours(req, res, next) {
    const now = new Date();

    const day = now.getDay();
    const hour = now.getHours();

    const isWeekday = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHour) {
        next();
    } else {
        res.status(403).send(`
            <h1>Website Closed</h1>
            <p>Available Monday to Friday, from 9 AM to 5 PM.</p>
        `);
    }
}

// Apply middleware
app.use(workingHours);

// Serve CSS files
app.use(express.static(path.join(__dirname, 'public')));

// Home route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Services route
app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

// Contact route
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
