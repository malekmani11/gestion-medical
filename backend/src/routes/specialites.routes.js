const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const authorize = require("../middlewares/roles"); 
const controller = require("../controllers/specialites.controller");

// CRUD Spécialités (admin uniquement)
router.post("/", auth, authorize("admin"), controller.createSpecialite);
router.get("/", auth, controller.getAllSpecialites);        // tous peuvent lire
router.get("/:id", auth, controller.getSpecialiteById);
router.put("/:id", auth,authorize("admin"), controller.updateSpecialite);
router.delete("/:id", auth,authorize("admin"), controller.deleteSpecialite);

module.exports = router;

