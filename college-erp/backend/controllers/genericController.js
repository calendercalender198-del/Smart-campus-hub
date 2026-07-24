const getModel = require("../models/genericModel");

// List all records for a module, optional ?type=Hackathon filter
exports.getAll = async (req, res) => {
  try {
    const Model = getModel(req.moduleKey);
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    if (req.query.status) filter.status = req.query.status;
    const records = await Model.find(filter).sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const Model = getModel(req.moduleKey);
    const record = await Model.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Not found" });
    res.json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const Model = getModel(req.moduleKey);
    const record = await Model.create({
      ...req.body,
      createdBy: req.user?.id,
    });
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const Model = getModel(req.moduleKey);
    const record = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!record) return res.status(404).json({ message: "Not found" });
    res.json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Add a status update to the timeline (used by Complaint Portal tracking)
exports.addStatusUpdate = async (req, res) => {
  try {
    const Model = getModel(req.moduleKey);
    const { status, note } = req.body;
    const record = await Model.findByIdAndUpdate(
      req.params.id,
      { status, $push: { statusTimeline: { status, note } } },
      { new: true }
    );
    if (!record) return res.status(404).json({ message: "Not found" });
    res.json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const Model = getModel(req.moduleKey);
    await Model.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
