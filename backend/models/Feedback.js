const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    teacherName: {
      type: String,
      required: true,
    },
    feedbackText: {
      type: String,
      required: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      select: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Feedback", feedbackSchema);