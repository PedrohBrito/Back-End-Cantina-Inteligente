
const express = require("express");
const cors = require("cors");
const pool = require("./config/database");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensagem: "API da Cantina Inteligente funcionando!"
  });
});

app.get("/teste-banco", async (req, res) => {
  try {
    const resultado = await pool.query(
      "SELECT NOW() AS horario"
    );

    res.json({
      mensagem: "Banco conectado com sucesso!",
      horario: resultado.rows[0].horario
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: "Não foi possível conectar ao banco."
    });
  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
