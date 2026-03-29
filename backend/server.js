const express = require('express');
const cors = require('cors');
require('dotenv').config();

const path = require('path');

const app = express();
const port = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Load Routes
const routes = require('./routes');
app.use('/api', routes);

app.listen(port, () => {
    console.log(`Backend server is running on http://localhost:${port}`);
});
