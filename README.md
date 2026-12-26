# LifeDrop – Blood Donor Availability Directory

A responsive React + Vite + Tailwind CSS directory connecting communities with voluntary blood donors, complete with a public directory and an admin dashboard.

## Local Development

```bash
npm install
npm run dev
```

## Supabase Setup

1. Create a `.env` file in the project root:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
   ```
2. Open your Supabase Dashboard → **SQL Editor → New query**.
3. Copy the SQL from [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql) on GitHub, paste it into the editor, and click **Run**.
4. *(Optional)* Sign up at `/register` and promote your account to Super Admin in SQL Editor:
   ```sql
   update public.user_profiles set role = 'Super Admin' where email = 'your-email@example.com';
   ```
