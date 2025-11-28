const usuarioController = require("../controllers/usuario.controller");
const express = require("express");
const router = express.Router();
const validate = require("../middleware/auth");

router.post("/login", usuarioController.login);

router.post("/", validate, usuarioController.cadastrarUsuario);
router.get("/", validate, usuarioController.listarUsuarios);
router.get("/:id", validate, usuarioController.buscarUsuario);
router.put("/:id", validate, usuarioController.atualizarUsuario);
router.delete("/:id", validate, usuarioController.deletarUsuario);

module.exports = router;