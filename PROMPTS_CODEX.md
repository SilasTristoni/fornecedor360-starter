# Prompts prontos para usar no Codex

## Prompt inicial

Estou desenvolvendo um MVP de hackathon chamado Fornecedor 360.

Stack:
- Frontend: React + Vite
- Backend: Node.js + Express
- Banco: MySQL

Objetivo:
Criar uma plataforma inteligente de gestão de fornecedores para o comércio, com cadastro de fornecedores, documentos, avaliações, score de risco, alertas, dashboard e recomendação inteligente.

Regras:
- Manter o projeto simples, funcional e apresentável.
- Priorizar MVP estável.
- Não transformar em ERP completo.
- Criar código limpo, organizado e fácil de explicar para a banca.
- Melhorar UX/UI sem quebrar o fluxo principal.

Primeira tarefa:
Analise a estrutura do projeto, valide se está consistente e sugira melhorias priorizadas para o hackathon.

## Prompt para melhorar o dashboard

Melhore o dashboard do projeto Fornecedor 360 para a banca do hackathon.

Ele deve mostrar:
- Total de fornecedores;
- Fornecedores de alto risco;
- Documentos vencidos;
- Fornecedores aprovados;
- Ranking de melhores fornecedores;
- Alertas principais;
- Resumo visual por risco.

Priorize uma interface bonita, clara, objetiva e fácil de demonstrar em 1 minuto.

## Prompt para criar comparador de fornecedores

Crie uma tela de comparação de fornecedores.

A tela deve permitir comparar fornecedores por:
- Score;
- Risco;
- Categoria;
- Cidade/estado;
- Pontualidade;
- Qualidade;
- Preço;
- Documentação;
- Prazo médio.

No final, mostrar uma recomendação do melhor fornecedor com justificativa.

## Prompt para melhorar recomendação inteligente

Melhore a função de recomendação inteligente do backend.

A recomendação deve considerar:
- Score final;
- Documentos vencidos;
- Atrasos recorrentes;
- Reclamações;
- Criticidade;
- Qualidade;
- Preço.

A resposta deve ser simples, como:
"Fornecedor recomendado", "Monitorar com atenção", "Buscar alternativa" ou "Bloquear até regularização", sempre com justificativa.

## Prompt para adicionar autenticação simples

Adicione autenticação simples ao projeto.

Requisitos:
- Login com e-mail e senha;
- Senha com hash;
- JWT;
- Rotas protegidas no backend;
- Tela de login no frontend;
- Usuário admin inicial via seed.

Mantenha simples para hackathon.

## Prompt para preparar demo

Crie dados simulados e um roteiro de demonstração para a banca.

A demo deve mostrar:
1. Dashboard com alerta;
2. Fornecedor com documento vencido;
3. Avaliação ruim gerando score baixo;
4. Comparação com fornecedor melhor;
5. Recomendação inteligente;
6. Conclusão com impacto para o comércio.
