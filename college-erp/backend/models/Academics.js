const mongoose = require("mongoose");

const academicSchema = new mongoose.Schema(
  {
    courseName: { type: String, required: true },
    courseCode: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    credits: { type: Number, default: 3 },
    semester: { type: Number, required: true },
    instructor: { type: String },
    syllabusUrl: { type: String },
    schedule: [
      {
        day: String,
        startTime: String,
        endTime: String,
        room: String,
      },
    ],
    status: { type: String, default: "active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Academics", academicSchema);
