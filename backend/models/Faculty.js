const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema({
  facultyId: {
    type: String,
    trim: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  authority: {
    type: String,
    enum: ["HOD", "CFA", "Faculty", "Higher Authorities"],
  },
  role: {
    type: String,
    default: "faculty",
    trim: true,
  },
});

module.exports = mongoose.model("Faculty", facultySchema);
