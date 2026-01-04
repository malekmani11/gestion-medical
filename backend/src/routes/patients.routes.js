const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const patientsController = require("../controllers/patients.controller");

router.post("/", auth, patientsController.createPatient);
router.get("/", auth, patientsController.getAllPatients);
router.get("/:id", auth, patientsController.getPatientById);
router.put("/:id", auth, patientsController.updatePatient);
router.delete("/:id", auth, patientsController.deletePatient);

module.exports = router;
