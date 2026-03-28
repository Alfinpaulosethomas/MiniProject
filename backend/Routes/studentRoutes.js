const express = require("express");
const router = express.Router();
const Student = require("../models/Student");
const Complaint = require("../models/Complaint");

/* STUDENT REGISTER */
router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username and password are required" });
    }

    const existingStudent = await Student.findOne({ username });

    if (existingStudent) {
      return res.status(409).json({ message: "Username already exists" });
    }

    const student = await Student.create({ username, password });

    return res.status(201).json({
      message: "Registration successful",
      studentId: student._id,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
});

/* STUDENT LOGIN */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const student = await Student.findOne({ username, password });

  if (!student) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  res.json({
    message: "Login successful",
    role: student.role,
    studentId: student._id,
  });
});

/* DASHBOARD STATS */
router.get("/stats/:studentId", async (req, res) => {
  const studentId = req.params.studentId;

  const total = await Complaint.countDocuments({ student: studentId });
  const resolved = await Complaint.countDocuments({
    student: studentId,
    status: "Resolved",
  });
  const pending = await Complaint.countDocuments({
    student: studentId,
    status: "Pending",
  });

  res.json({ total, resolved, pending });
});

module.exports = router;
