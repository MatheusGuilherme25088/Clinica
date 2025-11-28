const pacientesController = require("../controllers/pacientes.controllers");
const express = require("express");
const router = express.Router();

router.post("/", pacientesController.cadastrarPacientes);
router.get("/", pacientesController.listarPacientes);
router.get("/:id", pacientesController.buscarPacientes);
router.put("/:id", pacientesController.atualizarPacientes);
router.delete("/:id", pacientesController.deletarPacientes);

module.exports = router;