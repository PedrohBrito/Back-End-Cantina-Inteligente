-- Listar cardápio completo com o nome da categoria
SELECT
    produtos.id,
    produtos.nome,
    produtos.preco,
    categorias.nome AS categoria,
    produtos.disponivel
FROM produtos
INNER JOIN categorias
ON produtos.categoria_id = categorias.id
ORDER BY produtos.id;

-- Listar todos os usuários cadastrados
SELECT id, nome, email, tipo, criado_em FROM usuarios;

-- Listar todos os pedidos realizados com o nome do cliente
SELECT
    pedidos.id AS pedido_id,
    usuarios.nome AS cliente,
    pedidos.valor_total,
    pedidos.status,
    pedidos.data_pedido
FROM pedidos
INNER JOIN usuarios
ON pedidos.usuario_id = usuarios.id
ORDER BY pedidos.data_pedido DESC;

-- Listar itens detalhados de cada pedido
SELECT
    itens_pedido.pedido_id,
    produtos.nome AS produto,
    itens_pedido.quantidade,
    itens_pedido.preco_unitario
FROM itens_pedido
INNER JOIN produtos
ON itens_pedido.produto_id = produtos.id;