const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    studentName: { type: String, required: true },
    subject: { type: String, required: true },
    date: { type: Date, default: Date.now },
    status: { type: String, enum: ["present", "absent", "late", "excused"], default: "present" },
    totalClasses: { type: Number, default: 0 },
    attendedClasses: { type: Number, default: 0 },
    percentage: { type: Number, default: 100 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Attendance", attendanceSchema);
