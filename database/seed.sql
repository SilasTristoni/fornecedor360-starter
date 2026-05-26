USE fornecedor360;

INSERT INTO suppliers
(name, cnpj, category, city, state, contact_name, email, phone, status, criticality, average_delivery_days)
VALUES
('Alfa Distribuidora', '12.345.678/0001-90', 'Alimentos', 'Joinville', 'SC', 'Marina Alves', 'contato@alfa.com.br', '(47) 99999-1111', 'ativo', 'estrategico', 3),
('Beta Embalagens', '98.765.432/0001-10', 'Embalagens', 'Blumenau', 'SC', 'Carlos Souza', 'vendas@beta.com.br', '(47) 99999-2222', 'ativo', 'critico', 8),
('Gama Serviços', '11.222.333/0001-44', 'Manutenção', 'Curitiba', 'PR', 'Paula Lima', 'paula@gama.com.br', '(41) 99999-3333', 'em_analise', 'operacional', 5);

INSERT INTO documents (supplier_id, name, expiration_date, status)
VALUES
(1, 'Cartão CNPJ', '2027-12-31', 'valido'),
(1, 'Certidão negativa', '2026-12-31', 'valido'),
(2, 'Cartão CNPJ', '2027-12-31', 'valido'),
(2, 'Certidão negativa', '2024-01-10', 'vencido'),
(3, 'Contrato social', '2026-08-20', 'valido');

INSERT INTO evaluations
(supplier_id, punctuality, quality, price_score, service_score, documentation_score, capacity_score, delay_count, complaint_count, notes)
VALUES
(1, 92, 88, 78, 85, 95, 90, 0, 0, 'Fornecedor confiável, entrega no prazo e documentação regular.'),
(2, 48, 70, 90, 62, 35, 65, 4, 1, 'Preço bom, mas apresenta atrasos e documento vencido.'),
(3, 72, 80, 74, 78, 82, 76, 1, 0, 'Fornecedor em análise, desempenho inicial aceitável.');
