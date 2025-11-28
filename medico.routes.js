const medicoController = require("../controllers/medico.controllers");
const express = require("express");
const router = express.Router();
const { validate, isAdmin, isMedico, canAccessMedicoData } = require("../middleware/auth");

router.get("/", medicoController.listarMedicos);

router.post("/", validate, isAdmin, medicoController.cadastrarMedico);
router.put("/:id", validate, isAdmin, medicoController.atualizarMedico);
router.delete("/:id", validate, isAdmin, medicoController.deletarMedico);

router.get("/:id", validate, canAccessMedicoData, medicoController.buscarMedico);
router.get("/:id/consultas", validate, canAccessMedicoData, medicoController.consultasPorMedico);

module.exports = router;