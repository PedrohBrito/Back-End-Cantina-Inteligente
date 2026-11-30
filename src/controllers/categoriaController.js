const pool = require("../config/database");


async function listar(req, res) {
  try {
    const resultado = await pool.query("SELECT * FROM categorias ORDER BY id ASC");
    return res.json(resultado.rows);
  } catch (error) {
    return res.status(500).json({ erro: "Erro ao listar categorias." });
  }
}


async function criar(req, res) {
  const { nome, descricao } = req.body;
  if (!nome) {
    return res.status(400).json({ erro: "O nome da categoria é obrigatório." });
  }


  try {
    const resultado = await pool.query(
      "INSERT INTO categorias (nome, descricao) VALUES ($1, $2) RETURNING *",
      [nome, descricao || null]
    );
    return res.status(201).json(resultado.rows[0]);
  } catch (error) {
    return res.status(500).json({ erro: "Erro ao cadastrar categoria." });
  }
}


module.exports = { listar, criar };