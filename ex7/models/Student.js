
const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
  rollNo: Number,
  studentName: String,
  branch: String,
  year: Number,
  cgpa: Number
});
module.exports = mongoose.model("Student", studentSchema);
