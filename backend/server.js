const express = require("express");
const cors = require("cors");

const authRoutes = require("./src/routes/authRoutes");
const appointmentRoutes = require("./src/routes/appointmentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

app.use(authRoutes);
app.use(appointmentRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000 ✅");
});