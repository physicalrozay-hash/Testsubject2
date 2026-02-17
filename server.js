const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');

const app = express();
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'hostel_db'
});

db.connect(err => {
  if (err) throw err;
  console.log('MySQL connected');
});

// Example route
app.post('/reserve', (req, res) => {
  const { studentName, roomNumber, startDate, endDate } = req.body;
  db.query(
    'INSERT INTO reservations (studentName, roomNumber, startDate, endDate) VALUES (?, ?, ?, ?)',
    [studentName, roomNumber, startDate, endDate],
    (err, result) => {
      if (err) throw err;
      res.send('Reservation added');
    }
  );
});

app.listen(3000, () => console.log('Server running on port 3000'));
