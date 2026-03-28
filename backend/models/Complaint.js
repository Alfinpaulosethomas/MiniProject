const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    complaintText: {
      type: String,
      required: true,
    },
    selectedAuthority: {
      type: String,
      required: true,
    },
    forwardedTo: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      default: "Pending",
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
      select: false // hides student reference from queries
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Complaint", complaintSchema);
