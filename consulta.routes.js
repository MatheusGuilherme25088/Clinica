const consultaController = require("../controllers/consulta.controllers");
const express = require("express");
const router = express.Router();
const { validate, isAdmin, isMedico, canAccessMedicoData } = require("../middleware/auth");

router.get("/relatorios/especialidade", consultaController.consultasPorEspecialidade);
router.get("/relatorios/status", consultaController.consultasPorStatus);

router.post("/", validate, consultaController.cadastrarConsulta);
router.get("/", validate, consultaController.listarConsultas);

router.get("/:id", validate, consultaController.buscarConsulta);
router.put("/:id", validate, consultaController.atualizarConsulta);
router.delete("/:id", validate, isAdmin, consultaController.deletarConsulta); 
router.get("/relatorios/medicos-pacientes", validate, isAdmin, consultaController.pacientesPorMedico); // Apenas admin

router.get("/medico/:medicoId", validate, isMedico, consultaController.consultasPorMedico);

module.exports = router;