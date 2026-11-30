const express = require("express");
const categoriaController = require("../controllers/categoriaController");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");


const router = express.Router();


router.get("/", categoriaController.listar);
router.post("/", authMiddleware, adminMiddleware, categoriaController.criar);


module.exports = router;