-- 1. USUARIOS DE TESTE (Senha para ambos: 123456)
INSERT INTO usuarios (nome, email, senha_hash, tipo)
VALUES
(
  'Administrador Cantina',
  'admin@cantina.com',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
  'ADMIN'
);
INSERT INTO usuarios (nome, email, senha_hash, tipo)
VALUES
(
  'Aluno Teste',
  'aluno@cantina.com',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
  'ALUNO'
);

-- 2. CATEGORIAS
INSERT INTO categorias (nome, descricao)
VALUES
('Lanches', 'Sanduíches e salgados'),
('Bebidas', 'Sucos e refrigerantes'),
('Doces', 'Sobremesas e doces'),
('Combos', 'Combinações de produtos');

-- 3. PRODUTOS DO CARDAPIO
INSERT INTO produtos (nome, descricao, preco, disponivel, categoria_id)
VALUES
('X-Burguer', 'Hambúrguer com queijo', 12.00, TRUE, 1),
('Coxinha', 'Coxinha de frango', 6.00, TRUE, 1),
('Suco de Laranja', 'Suco natural 300ml', 7.00, TRUE, 2),
('Refrigerante', 'Lata 350ml', 6.00, TRUE, 2),
('Brownie', 'Brownie de chocolate', 8.00, TRUE, 3),
('Combo Lanche', 'X-Burguer com refrigerante', 16.00, TRUE, 4);
