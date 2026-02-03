# Checklist Administrativo

Aplicação completa para criação de templates administrativos e acompanhamento de checklists operacionais.

## Visão geral

- **Templates:** cadastre modelos reutilizáveis com itens obrigatórios.
- **Checklists:** crie checklists a partir de templates, acompanhe o status e o progresso.
- **API local:** backend em Node.js com SQLite para persistência.

## Estrutura

```
backend/    # API Express + SQLite
frontend/   # Aplicação React (Vite)
```

## Requisitos

- Node.js 18+
- npm ou yarn

## Como executar

### Backend

```bash
cd backend
npm install
npm run dev
```

A API ficará disponível em `http://localhost:3001/api`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173` para usar a interface.

## Endpoints principais

- `GET /api/templates`
- `POST /api/templates`
- `GET /api/checklists`
- `POST /api/checklists`

## Observações

- O banco SQLite é criado automaticamente em `backend/data/checklist.sqlite`.
- Para ambientes produtivos, configure variáveis de ambiente e políticas de CORS conforme necessário.
