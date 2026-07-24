const mongoose = require("mongoose");

// One flexible schema reused for every module (transport, events, clubs, etc).
// "type" holds the subType (e.g. "Hackathon", "UPI", "Hostel").
// "data" holds any module-specific fields as free-form JSON so you don't
// need a new schema for every single feature - add fields from the frontend
// without touching backend code.
const genericSchema = new mongoose.Schema(
  {
    type: { type: String, required: true }, // subType, e.g. "Hackathon"
    title: { type: String, required: true },
    description: { type: String },
    status: { type: String, default: "active" }, // active/pending/resolved/etc
    statusTimeline: [
      {
        status: String,
        note: String,
        date: { type: Date, default: Date.now },
      },
    ],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    data: { type: mongoose.Schema.Types.Mixed, default: {} }, // module-specific fields
  },
  { timestamps: true }
);

const modelCache = {};

// Returns (and caches) a Mongoose model bound to its own collection,
// e.g. getModel("transport") -> collection "transport_records"
function getModel(moduleKey) {
  if (modelCache[moduleKey]) return modelCache[moduleKey];
  const model = mongoose.model(moduleKey, genericSchema, `${moduleKey}_records`);
  modelCache[moduleKey] = model;
  return model;
}

module.exports = getModel;
