const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");
const Complaint = require("../models/Complaint");
const Feedback = require("../models/Feedback");

/* FACULTY LOGIN */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const faculty = await Faculty.findOne({ username, password });

  if (!faculty) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  res.json({
    message: "Login successful",
    facultyId: faculty._id,
    username: faculty.username,
    role: faculty.role,
    authority: faculty.authority || "Faculty",
  });
});

/* GET COMPLAINTS */
router.get("/complaints/:authority", async (req, res) => {
  const authority = req.params.authority;
  const username = req.query.username;

  let authorityList = ["Faculty"];

  if (authority === "HOD") {
    authorityList = ["HOD"];
  }

  if (authority === "CFA") {
    authorityList = ["CFA"];
  }

  if (authority === "Higher Authorities") {
    authorityList = ["Higher Authorities"];
  }

  let complaints = [];

  if (username) {
    complaints = await Complaint.find({
      $or: [
        { forwardedTo: username },
        {
          forwardedTo: { $exists: false },
          selectedAuthority: { $in: authorityList },
        },
      ],
    }).sort({ createdAt: -1 });
  } else {
    complaints = await Complaint.find({
      $or: [
        { forwardedTo: { $in: authorityList } },
        {
          forwardedTo: { $exists: false },
          selectedAuthority: { $in: authorityList },
        },
      ],
    }).sort({ createdAt: -1 });
  }

  res.json(complaints);
});

/* GET FEEDBACKS */
router.get("/feedbacks/:teacherName", async (req, res) => {
  const teacherName = req.params.teacherName;
  const allFeedbacks = await Feedback.find().sort({ createdAt: -1 });

  const feedbacks = allFeedbacks.filter((item) => {
    return (
      item.teacherName === teacherName ||
      item.teacherName.includes(teacherName) ||
      teacherName.includes(item.teacherName)
    );
  });

  res.json(feedbacks);
});

/* FORWARD COMPLAINT */
router.patch("/complaints/:complaintId/forward", async (req, res) => {
  const complaintId = req.params.complaintId;
  const targetAuthority = req.body.targetAuthority;

  if (!targetAuthority) {
    return res.status(400).json({ message: "Target authority is required" });
  }

  let forwardedTo = targetAuthority;

  if (targetAuthority === "Higher Authorities") {
    const faculty = await Faculty.findOne({ authority: "Higher Authorities" });
    if (faculty) {
      forwardedTo = faculty.username;
    }
  }

  if (targetAuthority === "HOD") {
    const faculty = await Faculty.findOne({ authority: "HOD" });
    if (faculty) {
      forwardedTo = faculty.username;
    }
  }

  if (targetAuthority === "CFA") {
    const faculty = await Faculty.findOne({ authority: "CFA" });
    if (faculty) {
      forwardedTo = faculty.username;
    }
  }

  if (targetAuthority === "Faculty") {
    const faculty = await Faculty.findOne({ authority: "Faculty" });
    if (faculty) {
      forwardedTo = faculty.username;
    }
  }

  const updatedComplaint = await Complaint.findByIdAndUpdate(
    complaintId,
    { forwardedTo },
    { new: true }
  );

  if (!updatedComplaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  res.json({
    message: "Complaint forwarded successfully",
    updatedComplaint,
  });
});

module.exports = router;
