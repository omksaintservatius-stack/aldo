const express = require('express');
const db = require('./database');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
  res.redirect('/login');
});

app.get('/login', (req, res) => {
  res.render('login', {});
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const query = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;

  console.log('Executing query:', query);

  db.get(query, (err, user) => {
    if (err) {
      console.error('Database error:', err);
      return res.render('login', { error: 'Database error occurred' });
    }

    if (user) {
      res.render('login', { success: `Login berhasil! Selamat datang, ${user.name}` });
    } else {
      res.render('login', { error: 'Email atau password salah' });
    }
  });
});

app.get('/search', (req, res) => {
  const query = req.query.q || '';
  res.render('search', { query });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
  console.log('Aplikasi siap untuk pengujian keamanan!');
});
