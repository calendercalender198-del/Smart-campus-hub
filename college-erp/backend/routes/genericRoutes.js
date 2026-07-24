const express = require("express");
const ctrl = require("../controllers/genericController");
const { protect } = require("../middleware/auth");

// Creates one router per module, all sharing the same generic controller.
// Final routes look like: /api/transport, /api/events, /api/fees ...
function buildRouterFor(moduleKey) {
  const router = express.Router();

  router.get("/", protect, (req, res, next) => {
    req.moduleKey = moduleKey;
    next();
  }, ctrl.getAll);

  router.get("/:id", protect, (req, res, next) => {
    req.moduleKey = moduleKey;
    next();
  }, ctrl.getOne);

  router.post("/", protect, (req, res, next) => {
    req.moduleKey = moduleKey;
    next();
  }, ctrl.create);

  router.put("/:id", protect, (req, res, next) => {
    req.moduleKey = moduleKey;
    next();
  }, ctrl.update);

  router.patch("/:id/status", protect, (req, res, next) => {
    req.moduleKey = moduleKey;
    next();
  }, ctrl.addStatusUpdate);

  router.delete("/:id", protect, (req, res, next) => {
    req.moduleKey = moduleKey;
    next();
  }, ctrl.remove);

  return router;
}

module.exports = buildRouterFor;
