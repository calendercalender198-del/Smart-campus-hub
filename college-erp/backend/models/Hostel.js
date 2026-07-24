const mongoose = require("mongoose");

const hostelSchema = new mongoose.Schema(
  {
    blockName: { type: String, required: true },
    roomNumber: { type: String, required: true },
    capacity: { type: Number, default: 2 },
    occupants: [{ type: String }],
    wardenName: { type: String, required: true },
    wardenContact: { type: String },
    gatePasses: [
      {
        studentName: String,
        reason: String,
        outTime: Date,
        inTime: Date,
        status: { type: String, default: "pending" },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hostel", hostelSchema);
