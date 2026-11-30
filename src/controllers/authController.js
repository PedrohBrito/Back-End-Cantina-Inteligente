const authService = require("../services/authService");


async function cadastrar(req, res) {
  try {
    const dados = await authService.cadastrar(req.body);
    return res.status(201).json({
      mensagem: "Usuário cadastrado com sucesso!",
      ...dados
    });
  } catch (error) {
    return res.status(error.status || 500).json({ erro: error.message });
  }
}


async function login(req, res) {
  try {
    const dados = await authService.login(req.body);
    return res.json({
      mensagem: "Login realizado com sucesso!",
      ...dados
    });
  } catch (error) {
    return res.status(error.status || 500).json({ erro: error.message });
  }
}


module.exports = { cadastrar, login };