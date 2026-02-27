const db = require("../config/db");

// Create appointment
exports.createAppointment = (userId, name, email, date, callback) => {
  const sql =
    "INSERT INTO appointments (userId, name, email, date) VALUES (?, ?, ?, ?)";
  db.query(sql, [userId, name, email, date], callback);
};

// Get appointments (User/Admin)
exports.getAppointments = (userId, role, callback) => {
  let sql = "";

  if (role === "admin") {
    sql = "SELECT * FROM appointments ORDER BY id DESC";
    db.query(sql, callback);
  } else {
    sql = "SELECT * FROM appointments WHERE userId = ? ORDER BY id DESC";
    db.query(sql, [userId], callback);
  }
};
