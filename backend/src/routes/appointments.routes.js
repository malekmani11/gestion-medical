const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth");
const authorize = require("../middlewares/roles");
const controller = require("../controllers/appointments.controller");

/* =========================
   SECRETAIRE
========================= */

// ➕ créer rendez-vous
router.post(
  "/",
  auth,
  authorize("secretaire"),
  controller.createAppointment
);

// 👀 tous les RDV
router.get(
  "/",
  auth,
  authorize("admin", "secretaire"),
  controller.getAppointments
);

// ✏️ modifier statut
router.put(
  "/:id/statut",
  auth,
  authorize("secretaire"),
  controller.updateAppointmentStatus
);

/* =========================
   MEDECIN
========================= */

router.get(
  "/medecin/me",
  auth,
  authorize("medecin"),
  controller.getMyAppointments
);

/* =========================
   PATIENT
========================= */

router.get(
  "/patient/me",
  auth,
  authorize("patient"),
  controller.getPatientAppointments
);

module.exports = router;
