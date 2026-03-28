const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");
const Feedback = require("../models/Feedback");
const Faculty = require("../models/Faculty");

/* CREATE COMPLAINT */
router.post("/create", async (req, res) => {
  const { complaintText, selectedAuthority, studentId } = req.body;

  let forwardedTo = "CFA";

  if (selectedAuthority === "CFA") {
    forwardedTo = "HOD";
  }

  if (selectedAuthority === "HOD") {
    const faculty = await Faculty.findOne({ authority: "CFA" });
    if (faculty) {
      forwardedTo = faculty.username;
    }
  }

  if (selectedAuthority === "Faculty") {
    const faculty = await Faculty.findOne({ authority: "CFA" });
    if (faculty) {
      forwardedTo = faculty.username;
    }
  }

  if (selectedAuthority === "Higher Authorities") {
    const faculty = await Faculty.findOne({ authority: "CFA" });
    if (faculty) {
      forwardedTo = faculty.username;
    }
  }

  if (selectedAuthority === "CFA") {
    const faculty = await Faculty.findOne({ authority: "HOD" });
    if (faculty) {
      forwardedTo = faculty.username;
    }
  }

  const complaint = new Complaint({
    complaintText,
    selectedAuthority,
    forwardedTo,
    student: studentId,
  });

  await complaint.save();

  res.json({
    message: "Complaint submitted successfully",
    assignedTo: forwardedTo,
  });
});

/* GET STUDENT COMPLAINTS */
router.get("/student/:studentId", async (req, res) => {
  const complaints = await Complaint.find({
    student: req.params.studentId,
  });

  res.json(complaints);
});

/* SUBMIT FEEDBACK */
router.post("/feedback", async (req, res) => {
  const { teacherName, feedbackText, studentId } = req.body;

  const feedback = new Feedback({
    teacherName,
    feedbackText,
    student: studentId,
  });

  await feedback.save();

  res.json({ message: "Feedback submitted successfully" });
});

module.exports = router;
