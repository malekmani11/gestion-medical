const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth");
const authorize = require("../middlewares/roles");
const controller = require("../controllers/ai.controller");

router.post(
  "/consultation/:consultationId",
  auth,
  authorize("medecin"),
  controller.analyzeConsultation
);

module.exports = router;
