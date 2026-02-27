const db = require("../config/db");

// ============================
// REGISTER
// ============================
exports.register = (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.json({
      success: false,
      message: "Username, Email, Password required ❌",
    });
  }

  // ✅ ONLY EMAIL CHECK
  const checkEmailSql = "SELECT id FROM users WHERE email = ?";
  db.query(checkEmailSql, [email], (err, result) => {
    if (err) {
      console.log("DB ERROR ❌", err);
      return res.status(500).json({
        success: false,
        message: "Database error",
      });
    }

    if (result.length > 0) {
      return res.json({
        success: false,
        message: "Email already exists ❌",
      });
    }

    // ✅ Insert user (username duplicate चालेल)
    const insertSql =
      "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, 'user')";

    db.query(insertSql, [username, email, password], (err2) => {
      if (err2) {
        console.log("DB ERROR ❌", err2);
        return res.status(500).json({
          success: false,
          message: "Database error",
        });
      }

      res.json({
        success: true,
        message: "Register Successful ✅ Now Login",
      });
    });
  });
};

// ============================
// LOGIN
// ============================
exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({
      success: false,
      message: "Email and Password required ❌",
    });
  }

  const sql =
    "SELECT id, username, email, role FROM users WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, result) => {
    if (err) {
      console.log("DB ERROR ❌", err);
      return res.status(500).json({
        success: false,
        message: "Database error",
      });
    }

    if (result.length > 0) {
      res.json({
        success: true,
        message: "Login Successful ✅",
        user: result[0],
      });
    } else {
      res.json({
        success: false,
        message: "Invalid Login ❌",
      });
    }
  });
};