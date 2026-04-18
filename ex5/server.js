//create node server with expressjs
const express = require('express');
const app = express();
const port = 3000;  
const path = require('path');

//add style.css file present in the current directory
app.use(express.static(path.join(__dirname, '')));

app.use(express.urlencoded({ extended: true }));

// Route to serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route to handle order requests
app.get('/order', (req, res) => {
    const item = req.query.food;
    res.send(`Your order for a ${item} has been received!`);
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});