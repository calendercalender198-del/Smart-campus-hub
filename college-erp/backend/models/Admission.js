const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema(
  {
    applicantName: { type: String, required: true },
    applicationNumber: { type: String, required: true, unique: true },
    targetProgram: { type: String, required: true },
    entranceScore: { type: Number },
    documentStatus: { type: String, enum: ["pending", "verified", "rejected"], default: "pending" },
    seatAllotmentStatus: { type: String, enum: ["applied", "allocated", "confirmed", "waitlisted"], default: "applied" },
    contactEmail: { type: String },
    contactPhone: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Admission", admissionSchema);
