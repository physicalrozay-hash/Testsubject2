const bcrypt = require('bcryptjs');
app.post('/register', async (req, res) => {
  const { username, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  db.query('INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
    [username, hashed, role], (err) => {
      if (err) throw err;
      res.send('User registered');
    });
});const jwt = require('jsonwebtoken');
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  db.query('SELECT * FROM users WHERE username=?', [username], async (err, results) => {
    if (results.length === 0) return res.status(401).send('User not found');
    const match = await bcrypt.compare(password, results[0].password);
    if (!match) return res.status(401).send('Invalid password');
    const token = jwt.sign({ id: results[0].id, role: results[0].role }, 'secretkey');
    res.json({ token });
  });
});function auth(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).send('No token');
  jwt.verify(token, 'secretkey', (err, decoded) => {
    if (err) return res.status(403).send('Invalid token');
    req.user = decoded;
    next();
  });
}

app.get('/reservations', auth, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).send('Admins only');
  // fetch reservations
});