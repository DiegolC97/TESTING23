# TEST PELIONS

A production-ready web application built with **Next.js 15**, **TypeScript**, and **Prisma**.

---

## Tech Stack

| Layer       | Technology                              |
|-------------|-----------------------------------------|
| Framework   | [Next.js 15](https://nextjs.org) (App Router) |
| Language    | [TypeScript 5](https://www.typescriptlang.org) |
| ORM         | [Prisma 5](https://www.prisma.io)       |
| Linting     | ESLint 9 (flat config)                  |
| Formatting  | Prettier 3                              |

---

## Project Structure

```
.
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Database seed script
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── health/      # GET  /api/health
│   │   │   ├── users/       # CRUD /api/users
│   │   │   └── posts/       # CRUD /api/posts
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   ├── loading.tsx      # Global loading UI
│   │   ├── error.tsx        # Global error boundary
│   │   ├── not-found.tsx    # 404 page
│   │   └── globals.css      # Global styles
│   ├── components/
│   │   ├── layout/          # Header, Footer
│   │   └── ui/              # Reusable UI primitives (Button, Card)
│   ├── lib/
│   │   ├── prisma.ts        # Prisma client singleton
│   │   └── utils.ts         # Utility helpers
│   └── types/
│       └── index.ts         # Shared TypeScript types
├── .env.example             # Environment variable template
├── .prettierrc              # Prettier config
├── eslint.config.mjs        # ESLint flat config
├── next.config.ts           # Next.js config
├── tsconfig.json            # TypeScript config
└── package.json
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and set your `DATABASE_URL`. For local development, the default SQLite config works out of the box:

```env
DATABASE_URL="file:./dev.db"
```

### 3. Set up the database

```bash
# Run migrations and generate the Prisma client
npm run db:migrate

# (Optional) Seed the database with sample data
npm run db:seed
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Next.js in development mode |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Lint the codebase |
| `npm run lint:fix` | Auto-fix lint issues |
| `npm run format` | Format all files with Prettier |
| `npm run type-check` | Run TypeScript compiler check |
| `npm run db:generate` | Re-generate Prisma client |
| `npm run db:migrate` | Run database migrations (dev) |
| `npm run db:migrate:prod` | Deploy migrations (production) |
| `npm run db:push` | Push schema changes without migrations |
| `npm run db:studio` | Open Prisma Studio GUI |
| `npm run db:seed` | Seed the database |

---

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/health` | Health check (includes DB ping) |
| `GET` | `/api/users` | List users (paginated) |
| `POST` | `/api/users` | Create a user |
| `GET` | `/api/users/:id` | Get user by ID (with posts) |
| `PATCH` | `/api/users/:id` | Update user |
| `DELETE` | `/api/users/:id` | Delete user |
| `GET` | `/api/posts` | List published posts (paginated) |
| `POST` | `/api/posts` | Create a post |

### Pagination query params

```
GET /api/users?page=1&limit=10
GET /api/posts?page=1&limit=10&authorId=<id>
```

---

## Database

The schema ships with two models: **User** and **Post**.  
To switch from SQLite to PostgreSQL (recommended for production):

1. Update `DATABASE_URL` in `.env.local`
2. Change the `provider` in `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. Re-run `npm run db:migrate`

---

## Deployment

### Vercel (recommended)

```bash
vercel deploy
```

Set the following environment variables in the Vercel dashboard:
- `DATABASE_URL` — your production database connection string
- `NEXT_PUBLIC_APP_URL` — your production URL

### Docker / Other platforms

```bash
npm run build
npm run db:migrate:prod
npm run start
```

---

## License

MIT
