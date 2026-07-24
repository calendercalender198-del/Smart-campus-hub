const mongoose = require("mongoose");

const placementSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true },
    jobRole: { type: String, required: true },
    ctc: { type: String, required: true },
    eligibleDepartments: [{ type: String }],
    driveDate: { type: Date, required: true },
    venue: { type: String, default: "Campus Auditorium" },
    status: { type: String, enum: ["upcoming", "ongoing", "completed"], default: "upcoming" },
    applicants: [
      {
        studentName: String,
        email: String,
        cgpa: Number,
        applicationStatus: { type: String, default: "Applied" },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Placement", placementSchema);
