# Issue: Setup Project Backend — Bun + ElysiaJS + Drizzle + MySQL

## Objective

Membuat project backend API baru menggunakan **Bun** sebagai runtime, **ElysiaJS** sebagai framework HTTP, **Drizzle ORM** untuk database layer, dan **MySQL** sebagai database.

---

## Tasks

### 1. Init Project
- `bun init` di folder ini
- Install dependencies:
  - `elysia` + `@elysiajs/cors`
  - `drizzle-orm` + `drizzle-kit` + `mysql2`
- Setup TypeScript config

### 2. Setup Struktur Folder
```
src/
├── index.ts          # Entry point — start Elysia server
├── db/
│   ├── index.ts      # Drizzle client & DB connection
│   └── schema.ts     # Drizzle table schemas
├── routes/
│   └── index.ts      # Route definitions
└── env.ts            # Environment variables
drizzle.config.ts     # Drizzle Kit config (migrations)
.env                  # DB credentials
```

### 3. Koneksi Database
- Buat Drizzle client pakai `mysql2` pool connection
- Config `.env` untuk `DATABASE_URL`
- Setup `drizzle.config.ts` untuk migration

### 4. Definisi Schema
- Buat minimal 1 tabel contoh (misal: `users`) di `schema.ts`
- Generate & run migration pertama via `drizzle-kit`

### 5. Setup Routes & Server
- Buat Elysia app di `index.ts` dengan CORS
- Buat contoh CRUD routes di `routes/`
- Pastikan server jalan di `bun run dev`

### 6. Script package.json
- `dev` — jalankan server dengan `--watch`
- `db:generate` — generate migration
- `db:migrate` — push migration ke DB

---

## Acceptance Criteria
- [ ] `bun run dev` → server jalan tanpa error
- [ ] Endpoint CRUD contoh bisa hit & response JSON
- [ ] Koneksi ke MySQL berhasil via Drizzle
- [ ] Migration bisa di-generate dan di-push
