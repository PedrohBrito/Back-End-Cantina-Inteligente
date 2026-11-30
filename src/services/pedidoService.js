const pool = require("../config/database");

async function criarPedido(usuarioId, itens) {
  // RN02: Um pedido deverá possuir pelo menos um item
  if (!Array.isArray(itens) || itens.length === 0) {
    const erro = new Error("O pedido deve conter pelo menos um item.");
    erro.status = 400;
    throw erro;
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    let valorTotal = 0;
    const itensValidados = [];

    for (const item of itens) {
      if (!item.produto_id || !item.quantidade || item.quantidade <= 0) {
        const erro = new Error("Produto e quantidade válida são obrigatórios em cada item.");
        erro.status = 400;
        throw erro;
      }

      const prodRes = await client.query(
        "SELECT id, nome, preco, disponivel FROM produtos WHERE id = $1",
        [item.produto_id]
      );

      const produto = prodRes.rows[0];
      if (!produto) {
        const erro = new Error(`Produto ID ${item.produto_id} não encontrado.`);
        erro.status = 404;
        throw erro;
      }

      // RN01: Não deverá ser possível realizar pedidos de produtos indisponíveis
      if (!produto.disponivel) {
        const erro = new Error(`O produto "${produto.nome}" está indisponível no momento.`);
        erro.status = 400;
        throw erro;
      }

      const precoUnitario = Number(produto.preco);
      valorTotal += precoUnitario * item.quantidade;

      itensValidados.push({
        produto_id: produto.id,
        quantidade: item.quantidade,
        preco_unitario: precoUnitario
      });
    }

    // RN03: O valor total do pedido corresponde à soma dos itens
    const pedidoRes = await client.query(
      `INSERT INTO pedidos (usuario_id, valor_total, status)
       VALUES ($1, $2, 'RECEBIDO')
       RETURNING *`,
      [usuarioId, valorTotal.toFixed(2)]
    );

    const pedido = pedidoRes.rows[0];

    for (const item of itensValidados) {
      await client.query(
        `INSERT INTO itens_pedido (pedido_id, produto_id, quantidade, preco_unitario)
         VALUES ($1, $2, $3, $4)`,
        [pedido.id, item.produto_id, item.quantidade, item.preco_unitario]
      );
    }

    await client.query("COMMIT");
    return { ...pedido, itens: itensValidados };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

async function listarPedidos(usuario) {
  let query = `
    SELECT p.id, p.usuario_id, u.nome AS cliente_nome, p.data_pedido, p.valor_total, p.status
    FROM pedidos p
    INNER JOIN usuarios u ON p.usuario_id = u.id
  `;
  const params = [];

  if (usuario.tipo !== "ADMIN") {
    params.push(usuario.id);
    query += " WHERE p.usuario_id = $1";
  }

  query += " ORDER BY p.data_pedido DESC";

  const resultado = await pool.query(query, params);
  return resultado.rows;
}

async function buscarPedidoPorId(id, usuario) {
  const pedidoRes = await pool.query(
    `SELECT p.*, u.nome AS cliente_nome
     FROM pedidos p
     INNER JOIN usuarios u ON p.usuario_id = u.id
     WHERE p.id = $1`,
    [id]
  );

  const pedido = pedidoRes.rows[0];
  if (!pedido) {
    const erro = new Error("Pedido não encontrado.");
    erro.status = 404;
    throw erro;
  }

  if (usuario.tipo !== "ADMIN" && pedido.usuario_id !== usuario.id) {
    const erro = new Error("Acesso negado a este pedido.");
    erro.status = 403;
    throw erro;
  }

  const itensRes = await pool.query(
    `SELECT ip.id, ip.produto_id, pr.nome AS produto_nome, ip.quantidade, ip.preco_unitario
     FROM itens_pedido ip
     INNER JOIN produtos pr ON ip.produto_id = pr.id
     WHERE ip.pedido_id = $1`,
    [id]
  );

  return { ...pedido, itens: itensRes.rows };
}

// RN05: Atualização de status conforme andamento
async function atualizarStatus(id, status) {
  const statusPermitidos = ["RECEBIDO", "EM_PREPARO", "PRONTO", "RETIRADO", "CANCELADO"];
  if (!statusPermitidos.includes(status)) {
    const erro = new Error("Status inválido.");
    erro.status = 400;
    throw erro;
  }

  const resultado = await pool.query(
    `UPDATE pedidos SET status = $1 WHERE id = $2 RETURNING *`,
    [status, id]
  );

  if (resultado.rows.length === 0) {
    const erro = new Error("Pedido não encontrado.");
    erro.status = 404;
    throw erro;
  }

  return resultado.rows[0];
}

module.exports = { criarPedido, listarPedidos, buscarPedidoPorId, atualizarStatus };