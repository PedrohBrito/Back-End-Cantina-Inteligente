const pool = require("../config/database");


async function perfil(req, res) {
  try {
    const resultado = await pool.query(
      "SELECT id, nome, email, tipo, criado_em FROM usuarios WHERE id = $1",
      [req.usuario.id]
    );
    return res.json(resultado.rows[0]);
  } catch (error) {
    return res.status(500).json({ erro: "Erro ao buscar perfil do usuário." });
  }
}


async function listarTodos(req, res) {
  try {
    const resultado = await pool.query(
      "SELECT id, nome, email, tipo, criado_em FROM usuarios ORDER BY nome ASC"
    );
    return res.json(resultado.rows);
  } catch (error) {
    return res.status(500).json({ erro: "Erro ao listar usuários." });
  }
}


module.exports = { perfil, listarTodos };