const express = require("express");
const produtoController = require("../controllers/produtoController");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const router = express.Router();

router.get("/", produtoController.listar);
router.get("/:id", produtoController.buscarPorId);
router.post("/", authMiddleware, adminMiddleware, produtoController.criar);
router.put("/:id", authMiddleware, adminMiddleware, produtoController.atualizar);
router.delete("/:id", authMiddleware, adminMiddleware, produtoController.remover);

module.exports = router;