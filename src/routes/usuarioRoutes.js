const express = require("express");
const usuarioController = require("../controllers/usuarioController");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");


const router = express.Router();


router.get("/perfil", authMiddleware, usuarioController.perfil);
router.get("/", authMiddleware, adminMiddleware, usuarioController.listarTodos);


module.exports = router;