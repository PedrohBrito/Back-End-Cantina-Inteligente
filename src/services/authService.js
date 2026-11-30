const bcrypt = require("bcryptjs");
const pool = require("../config/database");
const gerarToken = require("../utils/gerarToken");

async function cadastrar({ nome, email, senha }) {
  if (!nome || !email || !senha) {
    const erro = new Error("Nome, e-mail e senha são obrigatórios.");
    erro.status = 400;
    throw erro;
  }

  const usuarioExistente = await pool.query(
    "SELECT id FROM usuarios WHERE email = $1",
    [email]
  );

  if (usuarioExistente.rows.length > 0) {
    const erro = new Error("Este e-mail já está cadastrado.");
    erro.status = 409;
    throw erro;
  }

  const senhaHash = await bcrypt.hash(senha, 10);

  const resultado = await pool.query(
    `INSERT INTO usuarios (nome, email, senha_hash)
     VALUES ($1, $2, $3)
     RETURNING id, nome, email, tipo, criado_em`,
    [nome, email, senhaHash]
  );

  const usuario = resultado.rows[0];
  const token = gerarToken(usuario);

  return { usuario, token };
}

async function login({ email, senha }) {
  if (!email || !senha) {
    const erro = new Error("E-mail e senha são obrigatórios.");
    erro.status = 400;
    throw erro;
  }

  const resultado = await pool.query(
    "SELECT id, nome, email, senha_hash, tipo FROM usuarios WHERE email = $1",
    [email]
  );

  const usuario = resultado.rows[0];
  if (!usuario) {
    const erro = new Error("E-mail ou senha incorretos.");
    erro.status = 401;
    throw erro;
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
  if (!senhaValida) {
    const erro = new Error("E-mail ou senha incorretos.");
    erro.status = 401;
    throw erro;
  }

  const token = gerarToken(usuario);
  delete usuario.senha_hash;

  return { usuario, token };
}

module.exports = { cadastrar, login };