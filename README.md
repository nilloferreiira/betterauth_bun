# Bun Auth - Estudo de Autenticação com Bun, Elysia e Better Auth

Este projeto foi criado para estudar autenticação utilizando o pacote [better-auth](https://github.com/better-auth/better-auth), além de explorar o runtime Bun e o framework Elysia. É meu primeiro contato com Bun e Elysia, e a ideia principal foi aprender sobre autenticação moderna em aplicações web.

## Tecnologias Utilizadas

- **Bun**: Runtime JavaScript super rápido
- **Elysia**: Framework web para Bun
- **Better Auth**: Solução de autenticação
- **Drizzle ORM**: Mapeamento objeto-relacional para banco de dados
- **PostgreSQL**: Banco de dados relacional
- **Docker**: Para rodar o banco de dados localmente

## Como rodar o projeto

1. **Clone o repositório:**

   ```bash
   git clone <url-do-repo>
   cd bun-auth
   ```

2. **Instale as dependências:**

   ```bash
   bun install
   ```

3. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

   ```env
   BETTER_AUTH_SECRET=<sua-chave-secreta>
   BETTER_AUTH_URL=http://localhost:3333
   DATABASE_URL=postgresql://authuser:authpassword@localhost:5432/betterauth
   ```

4. **Suba o banco de dados com Docker:**

   ```bash
   docker compose up -d
   ```

5. **Rode as migrações do banco:**

   ```bash
   bun db:migrate
   ```

6. **Inicie o servidor de desenvolvimento:**
   ```bash
   bun run dev
   ```

## Estrutura do Projeto

- `src/` - Código fonte principal
- `src/database/schema/` - Schemas das tabelas do banco
- `src/http/` - Plugins e rotas HTTP
- `drizzle.config.ts` - Configuração do Drizzle ORM
- `docker-compose.yml` - Configuração do banco PostgreSQL

## Observações

- Este projeto é apenas para fins de estudo e experimentação.
- O foco foi aprender sobre autenticação, Bun, Elysia e integração com PostgreSQL.
- Sinta-se à vontade para explorar, modificar e sugerir melhorias!

---

Feito para aprender e compartilhar conhecimento sobre autenticação moderna e novas tecnologias no ecossistema JavaScript/TypeScript.
