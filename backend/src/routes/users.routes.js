const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth");
const authorize = require("../middlewares/roles");
const usersController = require("../controllers/users.controller");

// 👨‍⚕️ LISTE DES MÉDECINS (ADMIN + SECRETAIRE)
router.get(
  "/medecins",
  auth,
  authorize("admin", "secretaire"),
  usersController.getAllMedecins
);

// 🎭 CHANGER LE RÔLE (ADMIN)
router.put(
  "/:id/role",
  auth,
  authorize("admin"),
  usersController.updateUserRole
);

// ADMIN ONLY
router.get("/", auth, authorize("admin"), usersController.getAllUsers);
router.get("/:id", auth, authorize("admin"), usersController.getUserById);
router.put("/:id", auth, authorize("admin"), usersController.updateUser);
router.delete("/:id", auth, authorize("admin"), usersController.deleteUser);
router.put(
  "/:id/specialite",
  auth,
  authorize("admin"),
  usersController.assignSpecialite
);
module.exports = router;
