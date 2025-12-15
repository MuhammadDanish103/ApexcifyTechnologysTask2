// app.js - main server
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');


const membersRoute = require('./routes/members');
const db = require('./db'); // ensure DB initializes


const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


// Static files
app.use(express.static(path.join(__dirname, 'public')));


// API
app.use('/api/members', membersRoute);


// Fallback serve index for SPA
app.get('*', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});