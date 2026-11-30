const pedidoService = require("../services/pedidoService");


async function criar(req, res) {
  try {
    const pedido = await pedidoService.criarPedido(req.usuario.id, req.body.itens);
    return res.status(201).json({
      mensagem: "Pedido realizado com sucesso!",
      pedido
    });
  } catch (error) {
    return res.status(error.status || 500).json({ erro: error.message });
  }
}


async function listar(req, res) {
  try {
    const pedidos = await pedidoService.listarPedidos(req.usuario);
    return res.json(pedidos);
  } catch (error) {
    return res.status(error.status || 500).json({ erro: error.message });
  }
}


async function buscarPorId(req, res) {
  try {
    const pedido = await pedidoService.buscarPedidoPorId(req.params.id, req.usuario);
    return res.json(pedido);
  } catch (error) {
    return res.status(error.status || 500).json({ erro: error.message });
  }
}


async function atualizarStatus(req, res) {
  try {
    const pedido = await pedidoService.atualizarStatus(req.params.id, req.body.status);
    return res.json({
      mensagem: "Status do pedido atualizado!",
      pedido
    });
  } catch (error) {
    return res.status(error.status || 500).json({ erro: error.message });
  }
}


module.exports = { criar, listar, buscarPorId, atualizarStatus };