const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth");
const roles = require("../middlewares/roles");
const controller = require("../controllers/consultations.controller");

router.post(
  "/",
  auth,
  roles("medecin"),
  controller.createConsultation
);

router.get(
  "/mes-consultations",
  auth,
  roles("medecin"),
  controller.getMyConsultations
);

// 👤 PATIENT → ses consultations
router.get(
  "/patient/:patientId",
  auth,
  roles("patient"),
  controller.getConsultationsByPatient
);

router.get(
  "/",
  auth,
  roles("secretaire"),
  controller.getAllConsultations
);

router.get(
  "/:id",
  auth,
  roles("medecin", "secretaire"),
  controller.getConsultationById
);


router.put(
  "/:id",
  auth,
  roles("medecin"),
  controller.updateConsultation
);

module.exports = router;
