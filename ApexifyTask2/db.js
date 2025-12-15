// db.js - initializes sqlite database and exposes db object
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');


const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);


const dbPath = path.join(dataDir, 'gym.sqlite');
const db = new sqlite3.Database(dbPath);


// Create members table if not exists
const initSQL = `
CREATE TABLE IF NOT EXISTS members (
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT NOT NULL,
age INTEGER,
membership_type TEXT,
start_date TEXT,
active INTEGER DEFAULT 1
);
`;


db.serialize(() => {
db.run(initSQL);
});


module.exports = db;