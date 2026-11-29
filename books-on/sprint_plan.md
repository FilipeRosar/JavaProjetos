Sprint Plan — Projeto "books-on"
=================================

Resumo
------
Plano de 4 sprints (2 semanas cada) com objetivos, checklist e critérios de aceitação. Use as tarefas já criadas no tracker da sessão (ids: sprint1-setup, sprint1-core-backend, sprint2-auth, sprint2-validation-tests, sprint3-sales-reports, sprint3-frontend-core, sprint4-ux-polish, sprint4-deploy, sprint4-integration-tests, docs).

Recomendações
-------------
- Duração: 2 semanas por sprint.
- Daily: 15 min.
- Reviews: PR review + demo no final do sprint.
- Critério de "Done": código aprovado em PR, testes relevantes passando, documentação atualizada, deploy/preview (quando aplicável).

Sprint 1 — Setup & Fundamentos (2 semanas)
-----------------------------------------
Objetivo: projeto executável localmente e infraestrutura básica.
Checklist:
- Configurar ambiente de desenvolvimento (Maven, Node/Vite).
- Conferir application.properties e variáveis de ambiente.
- Criar/ajustar docker-compose para DB e app.
- Rodar backend local e validar endpoints GET básicos.
- Adicionar pipeline CI mínima (build e testes unitários).
Critério de aceitação:
- Backend e frontend rodam localmente; endpoints básicos retornam 200; CI executa build.

Sprint 2 — Autenticação & CRUD (2 semanas)
------------------------------------------
Objetivo: autenticação com JWT, roles e CRUD completo para entidades principais.
Checklist:
- Implementar endpoints de Auth (login/logout) e criação de usuário.
- Integrar JwtFilter e SecurityConfig para proteger rotas.
- CRUD para Book/Author/Publisher com DTOs/validações.
- Testes unitários para serviços e controllers principais.
Critério de aceitação:
- Login retorna token JWT utilizável; rotas protegidas exigem token; CRUD testado por unit tests.

Sprint 3 — Vendas, Relatórios & Frontend (2 semanas)
---------------------------------------------------
Objetivo: lógica de vendas, relatórios e integração com frontend.
Checklist:
- Implementar Sale, SaleItem e endpoints de venda.
- Gerar relatórios: vendas por período, top selling books.
- Frontend: login, rotas protegidas, listar/criar livros, autores e editoras, tela de vendas e relatório.
- Integração API <-> Frontend com autenticação.
Critério de aceitação:
- Concluir venda via API e via UI; relatório exibe dados coerentes; frontend consome API autenticada.

Sprint 4 — Polimento, Testes & Deploy (2 semanas)
------------------------------------------------
Objetivo: UX, testes de integração e preparo para deploy.
Checklist:
- Melhorias de UI/UX e validações de formulários.
- Testes de integração backend e E2E frontend (opcional: Cypress/Playwright).
- Criar Dockerfile(s) e ajustar docker-compose para produção.
- Atualizar README com instruções de setup, deploy e endpoints.
Critério de aceitação:
- Build Docker completo, smoke tests passando, documentação clara para replicar ambiente.

Tarefas adicionais e manutenção
------------------------------
- Monitoramento de bugs e backlog entre sprints.
- Criar issues para tarefas grandes antes de iniciar o sprint.

Próximos passos sugeridos
------------------------
- Confirmar se o arquivo deve ser comitado em repo (posso criar o commit/PR).
- Mapear responsáveis e estimativas para cada item do checklist.

Gerado automaticamente por Copilot CLI — posso criar o commit e PR se desejar.
