const produtoService = require("../services/produtoService");


async function listar(req, res) {
  try {
    const produtos = await produtoService.listar(req.query);
    return res.json(produtos);
  } catch (error) {
    return res.status(error.status || 500).json({ erro: error.message });
  }
}


async function buscarPorId(req, res) {
  try {
    const produto = await produtoService.buscarPorId(req.params.id);
    return res.json(produto);
  } catch (error) {
    return res.status(error.status || 500).json({ erro: error.message });
  }
}


async function criar(req, res) {
  try {
    const produto = await produtoService.criar(req.body);
    return res.status(201).json({
      mensagem: "Produto cadastrado com sucesso!",
      produto
    });
  } catch (error) {
    return res.status(error.status || 500).json({ erro: error.message });
  }
}


async function atualizar(req, res) {
  try {
    const produto = await produtoService.atualizar(req.params.id, req.body);
    return res.json({
      mensagem: "Produto atualizado com sucesso!",
      produto
    });
  } catch (error) {
    return res.status(error.status || 500).json({ erro: error.message });
  }
}


async function remover(req, res) {
  try {
    await produtoService.remover(req.params.id);
    return res.json({ mensagem: "Produto removido com sucesso!" });
  } catch (error) {
    return res.status(error.status || 500).json({ erro: error.message });
  }
}


module.exports = { listar, buscarPorId, criar, atualizar, remover };