# Fornecedor 360 — Starter Hackathon

Sistema inteligente para gestão de fornecedores no comércio.

## Stack definida

- Frontend: React + Vite
- Backend: Node.js + Express
- Banco: MySQL
- Comunicação: API REST
- Recomendação inteligente: score + regras de negócio no backend

## O que já vem pronto

- Estrutura inicial do frontend e backend
- API REST inicial
- Conexão com MySQL
- Scripts de banco com dados de exemplo
- Dashboard inicial
- Cadastro de fornecedores
- Detalhe do fornecedor
- Cadastro de documentos
- Cadastro de avaliações
- Cálculo automático de score de risco
- Recomendação textual baseada nos dados

## Como rodar com Docker para o MySQL

Na raiz do projeto:

```bash
docker compose up -d
```

Isso sobe um MySQL local com:

- Host: localhost
- Porta: 3306
- Usuário: root
- Senha: root
- Banco: fornecedor360

Os scripts `database/schema.sql` e `database/seed.sql` são executados automaticamente na primeira subida do container.

## Como rodar o backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend:
```text
http://localhost:3333
```

Teste:
```text
http://localhost:3333/api/health
```

## Como rodar o frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:
```text
http://localhost:5173
```

## Fluxo principal do MVP

1. Usuário acessa o dashboard.
2. Usuário cadastra um fornecedor.
3. Usuário adiciona documentos com validade.
4. Usuário registra uma avaliação.
5. Sistema calcula o score.
6. Sistema classifica o risco.
7. Sistema exibe alertas e recomendação.

## Regras do score

Critérios avaliados de 0 a 100:

- Pontualidade: 25%
- Qualidade: 25%
- Preço: 15%
- Documentação: 15%
- Atendimento: 10%
- Capacidade: 10%

Penalizações:

- Documento vencido: -15 pontos
- Mais de 2 atrasos: -10 pontos
- Reclamação registrada: -10 pontos
- Fornecedor crítico: -5 pontos

Classificação:

- 80 a 100: baixo risco
- 50 a 79: médio risco
- 0 a 49: alto risco

## Melhorias recomendadas para ganhar força na banca

1. Melhorar UX do dashboard.
2. Adicionar tela de comparação entre fornecedores.
3. Adicionar login simples com perfil de usuário.
4. Criar tela de fornecedores críticos.
5. Melhorar recomendação inteligente.
6. Criar dados simulados realistas.
7. Preparar uma demo com antes/depois.
8. Criar slides mostrando problema, solução, impacto e viabilidade.

## Pitch curto

O Fornecedor 360 resolve a falta de controle na gestão de fornecedores do comércio. A plataforma centraliza dados, documentos e avaliações, calcula automaticamente o risco de cada fornecedor e recomenda ações para melhorar compras, reduzir atrasos e evitar fornecedores irregulares.
