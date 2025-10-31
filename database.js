const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./users.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL
  )`);

  db.get("SELECT COUNT(*) as count FROM users", (err, row) => {
    if (row.count === 0) {
      db.run(`INSERT INTO users (email, password, name) VALUES
        ('admin@example.com', 'admin123', 'Administrator'),
        ('user@example.com', 'password123', 'Regular User')`);
      console.log('Sample users added to database');
    }
  });
});

module.exports = db;
