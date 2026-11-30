const express = require("express");
const pedidoController = require("../controllers/pedidoController");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const router = express.Router();

router.post("/", authMiddleware, pedidoController.criar);
router.get("/", authMiddleware, pedidoController.listar);
router.get("/:id", authMiddleware, pedidoController.buscarPorId);
router.patch("/:id/status", authMiddleware, adminMiddleware, pedidoController.atualizarStatus);

module.exports = router;