# API GraphQL com NestJS + Prisma + DataLoader + Subscriptions

![NestJS](https://img.shields.io/badge/NestJS-10-E0234E?style=flat&logo=nestjs)
![GraphQL](https://img.shields.io/badge/GraphQL-16-E10098?style=flat&logo=graphql)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=flat&logo=prisma)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?style=flat&logo=postgresql)
![Redis](https://img.shields.io/badge/Redis-7-DC382D?style=flat&logo=redis)

API GraphQL production-ready construída com NestJS, Prisma ORM, DataLoader para evitar N+1 queries, e Subscriptions em tempo real via WebSockets.

📚 **Curso completo:** https://destinodev.com/cursos/api-graphql-nestjs-prisma

---

## Sobre o Projeto

Plataforma de posts e comentários com:

- **CRUD** de usuários, posts e comentários via GraphQL
- **Autenticação JWT** com access token e refresh token
- **DataLoader** para resolver N+1 queries (de 100+ queries para 2)
- **Subscriptions** em tempo real (novos posts, comentários, notificações)
- **Paginação cursor-based** estilo Relay Spec
- **Filtros dinâmicos** e ordenação flexível
- **Upload de arquivos** (local ou AWS S3)
- **Deploy** no Railway com PostgreSQL e Redis

---

## Tecnologias

| Tecnologia | Versão | Uso |
|-----------|--------|-----|
| NestJS | 10.x | Framework Node.js |
| GraphQL + Apollo | 16.x | Query language |
| @nestjs/graphql | 12.x | Integração NestJS-GraphQL |
| Prisma ORM | 5.x | Acesso ao banco de dados |
| PostgreSQL | 15 | Banco de dados relacional |
| DataLoader | 2.x | Batching de queries |
| graphql-ws | 5.x | Subscriptions via WebSocket |
| JWT | - | Autenticação |
| Redis | 7 | PubSub para Subscriptions |
| Railway | - | Deploy e hosting |

---

## Pré-requisitos

- **Node.js** 18+ ([download](https://nodejs.org))
- **Docker** (para PostgreSQL e Redis locais)
- **npm** 9+

---

## Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/api-graphql-nestjs-prisma
cd api-graphql-nestjs-prisma
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

```bash
cp .env.example .env
# Edite o .env com suas configurações
```

### 4. Suba o PostgreSQL e Redis via Docker

```bash
# PostgreSQL
docker run --name graphql-db \
  -e POSTGRES_PASSWORD=secret \
  -e POSTGRES_DB=graphql_api \
  -p 5432:5432 \
  -d postgres:15

# Redis
docker run --name graphql-redis \
  -p 6379:6379 \
  -d redis:7-alpine
```

### 5. Execute as migrações e o seed

```bash
npx prisma migrate dev
npx prisma db seed
```

---

## Como Executar

```bash
# Desenvolvimento (hot reload)
npm run start:dev

# Produção
npm run build
npm run start:prod
```

Acesse o **GraphQL Playground**: http://localhost:3000/graphql

---

## Variáveis de Ambiente

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `DATABASE_URL` | URL de conexão do PostgreSQL | `postgresql://postgres:secret@localhost:5432/graphql_api` |
| `JWT_SECRET` | Secret do access token (use valor longo e aleatório) | `super-secret-key-32chars+` |
| `JWT_EXPIRES_IN` | Expiração do access token | `15m` |
| `JWT_REFRESH_SECRET` | Secret do refresh token | `another-secret-key-32chars+` |
| `JWT_REFRESH_EXPIRES_IN` | Expiração do refresh token | `7d` |
| `REDIS_HOST` | Host do Redis | `localhost` |
| `REDIS_PORT` | Porta do Redis | `6379` |
| `PORT` | Porta da aplicação | `3000` |
| `NODE_ENV` | Ambiente (`development` / `production`) | `development` |

---

## Estrutura do Projeto

```
src/
├── app.module.ts          ← Módulo raiz
├── main.ts                ← Bootstrap
├── auth/                  ← JWT Auth (login, register, refresh)
├── users/                 ← CRUD de usuários
├── posts/                 ← CRUD de posts
├── comments/              ← Comentários
├── prisma/                ← PrismaService global
├── dataloader/            ← DataLoaders (N+1 solution)
└── common/
    ├── guards/            ← GqlAuthGuard, RolesGuard
    ├── decorators/        ← @CurrentUser, @Roles
    └── pagination/        ← ConnectionArgs, PageInfo
prisma/
├── schema.prisma          ← Schema do banco
└── seed.ts                ← Dados iniciais
```

---

## Exemplos de Queries GraphQL

### Login

```graphql
mutation {
  login(input: { email: "joao@email.com", password: "senha123" }) {
    accessToken
    refreshToken
    user { id name }
  }
}
```

### Listar posts com paginação

```graphql
query {
  posts(first: 10, filter: { published: true, search: "nestjs" }) {
    edges {
      node { id title author { name } }
      cursor
    }
    pageInfo { hasNextPage endCursor }
    totalCount
  }
}
```

### Subscription de novos posts

```graphql
subscription {
  postCreated {
    type
    post { id title author { name } }
  }
}
```

---

## Scripts Disponíveis

```bash
npm run start:dev        # Desenvolvimento com hot reload
npm run start:prod       # Produção
npm run build            # Build TypeScript
npm run test             # Testes unitários
npm run test:e2e         # Testes de integração
npm run lint             # ESLint
npx prisma studio        # Interface visual do banco
npx prisma migrate dev   # Nova migração
npx prisma db seed       # Popular banco com dados de teste
```

---

## Deploy no Railway

1. Faça push do código para o GitHub
2. Crie um projeto no [Railway](https://railway.app)
3. Adicione os serviços **PostgreSQL** e **Redis**
4. Configure as variáveis de ambiente
5. Railway faz o deploy automaticamente!

---

## Licença

MIT © DestinoDev
