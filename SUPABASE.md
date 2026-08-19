# TK Wedding Stories — Supabase setup

## 1. Create project + run SQL

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/setup.sql` in **SQL Editor** (tables + storage only — no passwords in SQL)

## 2. Create admin login user (required)

**Authentication → Users → Add user**

| Field | Value |
|--------|--------|
| Email | `thrissurkaranphotography@gmail.com` |
| Password | `tkadmin12345` |
| Auto Confirm User | **ON** |

## 3. Connect the app (`.env`)

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_ADMIN_EMAIL=thrissurkaranphotography@gmail.com
```

Restart: `npm run dev`

## 4. Login

Open `/admin/login`

- Email: `thrissurkaranphotography@gmail.com` (shown automatically)
- Password: `tkadmin12345`

## What gets saved

- Content → `site_content` table  
- Photos → Storage bucket `media`
