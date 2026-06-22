# Supabase Setup

One-time setup to power the Careers admin panel and job applications.

1. Create a project at https://supabase.com.
2. Open **SQL Editor** and run `supabase/schema.sql` from this repo. This creates the
   `jobs` and `applications` tables, row-level security policies, and the `resumes`
   storage bucket.
3. Open **Storage** and confirm the `resumes` bucket exists and is **not public**.
4. Open **Authentication > Users** and create the one admin user (email + password).
   This is the only login the `/admin/login` page accepts — there is no public sign-up.
5. Open **Project Settings > API** and copy the **Project URL** and **anon public key**.
6. Create a `.env.local` file in the project root (it's gitignored) with:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
7. Run `npm run dev` and visit `/admin/login` to sign in with the admin user created in step 4.
