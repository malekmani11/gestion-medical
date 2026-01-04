const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth");
const roles = require("../middlewares/roles");
const controller = require("../controllers/factures.controller");

/* =========================
   🩺 MÉDECIN
========================= */

// créer une facture
router.post(
  "/",
  auth,
  roles("medecin"),
  controller.createFacture
);

// voir ses factures
router.get(
  "/mes-factures",
  auth,
  roles("medecin"),
  controller.getFacturesByMedecin
);

router.put(
  "/:id",
  auth,
  roles("medecin","secretaire"),
  controller.updateFacture
);


// consulter toutes les factures
router.get(
  "/",
  auth,
  roles("secretaire"),
  controller.getAllFactures
);

// consulter les factures d’un patient
router.get(
  "/patient/:patientId",
  auth,
  roles("secretaire"),
  controller.getFacturesByPatient
);


router.delete(
  "/:id",
  auth,
  roles("admin"),
  controller.deleteFacture
);

module.exports = router;
