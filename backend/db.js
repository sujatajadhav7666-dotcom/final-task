const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(':memory:');

db.serialize(() => {
  db.run(`CREATE TABLE internships (id INTEGER PRIMARY KEY, title TEXT, company TEXT)`);
  db.run(`INSERT INTO internships (title, company) VALUES (?, ?)`, ['Frontend Intern', 'TechNova']);
  db.run(`INSERT INTO internships (title, company) VALUES (?, ?)`, ['Backend Intern', 'DataWorks']);
  db.run(`CREATE TABLE applications (id INTEGER PRIMARY KEY, name TEXT, email TEXT, internshipId INTEGER)`);
});

module.exports = db;