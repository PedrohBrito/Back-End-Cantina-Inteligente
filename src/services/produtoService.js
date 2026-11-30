const pool = require("../config/database");

async function listar({ busca, categoria_id, apenas_disponiveis }) {
  let query = `
    SELECT p.id, p.nome, p.descricao, p.preco, p.imagem_url, p.disponivel,
           p.categoria_id, c.nome AS categoria_nome
    FROM produtos p
    INNER JOIN categorias c ON p.categoria_id = c.id
    WHERE 1=1
  `;
  const params = [];

  if (apenas_disponiveis === "true") {
    query += " AND p.disponivel = TRUE";
  }

  if (categoria_id) {
    params.push(categoria_id);
    query += ` AND p.categoria_id = $${params.length}`;
  }

  if (busca) {
    params.push(`%${busca}%`);
    query += ` AND p.nome ILIKE $${params.length}`;
  }

  query += " ORDER BY p.nome ASC";

  const resultado = await pool.query(query, params);
  return resultado.rows;
}

async function buscarPorId(id) {
  const resultado = await pool.query(
    `SELECT p.*, c.nome AS categoria_nome
     FROM produtos p
     INNER JOIN categorias c ON p.categoria_id = c.id
     WHERE p.id = $1`,
    [id]
  );

  if (resultado.rows.length === 0) {
    const erro = new Error("Produto não encontrado.");
    erro.status = 404;
    throw erro;
  }

  return resultado.rows[0];
}

async function criar({ nome, descricao, preco, imagem_url, disponivel = true, categoria_id }) {
  if (!nome || preco === undefined || !categoria_id) {
    const erro = new Error("Nome, preço e categoria são obrigatórios.");
    erro.status = 400;
    throw erro;
  }

  const resultado = await pool.query(
    `INSERT INTO produtos (nome, descricao, preco, imagem_url, disponivel, categoria_id)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [nome, descricao || null, preco, imagem_url || null, disponivel, categoria_id]
  );

  return resultado.rows[0];
}

async function atualizar(id, { nome, descricao, preco, imagem_url, disponivel, categoria_id }) {
  await buscarPorId(id);

  const resultado = await pool.query(
    `UPDATE produtos
     SET nome = COALESCE($1, nome),
         descricao = COALESCE($2, descricao),
         preco = COALESCE($3, preco),
         imagem_url = COALESCE($4, imagem_url),
         disponivel = COALESCE($5, disponivel),
         categoria_id = COALESCE($6, categoria_id)
     WHERE id = $7
     RETURNING *`,
    [nome, descricao, preco, imagem_url, disponivel, categoria_id, id]
  );

  return resultado.rows[0];
}

async function remover(id) {
  await buscarPorId(id);
  await pool.query("DELETE FROM produtos WHERE id = $1", [id]);
}

module.exports = { listar, buscarPorId, criar, atualizar, remover };