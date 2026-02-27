const express = require("express");
const router = express.Router();

const {
  bookAppointment,
  getAppointments
} = require("../controllers/appointmentController");

router.post("/appointment", bookAppointment);
router.get("/appointments", getAppointments);

module.exports = router;