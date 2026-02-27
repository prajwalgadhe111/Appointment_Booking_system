const db = require("../config/db");

// Email exists check
exports.checkEmailExists = (email, callback) => {
  const sql = "SELECT id FROM users WHERE email = ?";
  db.query(sql, [email], callback);
};

// Insert new user
exports.createUser = (username, email, password, callback) => {
  const sql =
    "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, 'user')";
  db.query(sql, [username, email, password], callback);
};

// Login by email + password
exports.loginUser = (email, password, callback) => {
  const sql =
    "SELECT id, username, email, role FROM users WHERE email = ? AND password = ?";
  db.query(sql, [email, password], callback);
};