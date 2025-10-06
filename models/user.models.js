const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  age: { type: Number, required: true },
  profile_pic: { type: String },
});

const StudentModel = mongoose.model("students", studentSchema);
module.exports = StudentModel;
