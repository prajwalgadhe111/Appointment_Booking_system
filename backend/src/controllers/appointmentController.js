const db = require("../config/db");

// ============================
// BOOK APPOINTMENT
// ============================
exports.bookAppointment = (req, res) => {
  const { userId, name, email, date } = req.body;

  if (!userId || !name || !email || !date) {
    return res.status(400).json({
      success: false,
      message: "All fields required ❌",
    });
  }

  const sql =
    "INSERT INTO appointments (user_id, name, email, date) VALUES (?, ?, ?, ?)";

  db.query(sql, [userId, name, email, date], (err) => {
    if (err) {
      console.log("DB ERROR ❌", err);

      if (err.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(500).json({
          success: false,
          message: "User not found in users table ❌",
        });
      }

      return res.status(500).json({
        success: false,
        message: "Database error",
      });
    }

    res.json({
      success: true,
      message: "Appointment booked successfully ✅",
    });
  });
};

// ============================
// GET APPOINTMENTS
// ============================
exports.getAppointments = (req, res) => {
  const { userId, role } = req.query;

  let sql = "";
  let params = [];

  if (role === "admin") {
    sql =
      "SELECT name, email, date FROM appointments ORDER BY id DESC";
  } else {
    sql =
      "SELECT name, email, date FROM appointments WHERE user_id = ? ORDER BY id DESC";
    params = [userId];
  }

  db.query(sql, params, (err, result) => {
    if (err) {
      console.log("DB ERROR ❌", err);
      return res.status(500).json({
        success: false,
        message: "Database error",
      });
    }

    res.json(result);
  });
};