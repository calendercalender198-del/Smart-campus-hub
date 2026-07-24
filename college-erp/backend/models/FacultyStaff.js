const mongoose = require("mongoose");

const facultyStaffSchema = new mongoose.Schema(
  {
    employeeId: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    department: { type: String, required: true },
    designation: { type: String, required: true }, // Professor, Associate Prof, Assistant Prof, Lab Tech
    qualification: { type: String },
    researchPapersCount: { type: Number, default: 0 },
    joiningDate: { type: Date, default: Date.now },
    status: { type: String, default: "active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("FacultyStaff", facultyStaffSchema);
