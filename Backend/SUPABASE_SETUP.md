# Supabase + Render + Vercel Setup

## 1) Create database objects in Supabase
1. Open your Supabase project.
2. Go to SQL Editor.
3. Run `Backend/database/supabase-schema.sql`.

## 2) Configure backend env on Render
Copy keys from `Backend/.env.example` and set them in Render:
- `NODE_ENV`
- `PORT`
- `FRONTEND_URL` (your Vercel domain)
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `DATABASE_URL`
- `DB_SSL`

## 3) Configure frontend env on Vercel
Copy keys from `Frontend/.env.example` and set:
- `API_BASE_URL` (your Render backend URL)
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

## Important
Your current backend still contains SQLite/MySQL connection logic.  
To fully run on Supabase Postgres in production, update backend DB connection code to use `DATABASE_URL` (Postgres driver or Supabase client).
