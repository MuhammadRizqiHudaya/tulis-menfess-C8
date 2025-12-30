const express = require('express');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();
app.use(express.json());

// koneksi DB
const db = mysql.createConnection({
  host: 'localhost',
  user: 'menfesapp',
  password: 'password123',
  database: 'tekser_menfess'
});

db.connect(err => {
  if (err) {
    console.error('DB error:', err);
  } else {
    console.log('MySQL connected');
  }
});

app.get('/', (req, res) => {
  res.send('Menfess App Running');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
