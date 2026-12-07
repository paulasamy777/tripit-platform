# Tripit Platform — Setup & Launch Guide (Windows PowerShell)

Your project is cleanly split into **two completely separate Next.js apps** sharing one **Supabase** backend:

- `tripit-web/` — The **public website** for students & schools (zero admin routes exposed; runs on `http://localhost:3000`).
- `tripit-admin/` — The **private company Admin Studio** (protected by Email & Password via Supabase Auth; same Tripit theme, colors, fonts & `motion.dev` animations; runs on `http://localhost:3001`).
- `supabase/schema.sql` — One-click SQL script that creates all tables, security policies (RLS), the `tripit-media` image storage bucket, and seeds all initial Tripit data.

---

## Step 1: Set Up Supabase (2 minutes)

1. Open [Supabase](https://supabase.com) and create a new project (e.g. `tripit-production`).
2. In the left sidebar, go to **SQL Editor → New Query**.
3. Open `supabase/schema.sql`, copy the entire file, paste it in the SQL Editor, and click **Run**.
4. Create your Admin account:
   - Go to **Authentication → Users → Add user → Create new user**.
   - Enter the company admin email & password (check **Auto Confirm User**).
   - *(Tip: Under Authentication → Providers → Email, you can disable public signups so nobody can register an admin account on their own.)*
5. Copy your API keys from **Project Settings → API**:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Step 2: Configure Environment Variables

### 1) Public Website (`tripit-web/.env.local`)
Copy `tripit-web/.env.example` to `tripit-web/.env.local` and fill in your values:

```env
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_WHATSAPP_NUMBER="2010XXXXXXXX"
NEXT_PUBLIC_INSTAGRAM_URL="https://www.instagram.com/tripit.eg/"
NEXT_PUBLIC_TIKTOK_URL="https://www.tiktok.com/@tripit.eg"
NEXT_PUBLIC_SUPABASE_URL="https://YOUR-PROJECT.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="YOUR-ANON-KEY"
REVALIDATE_SECRET="tripit-revalidate-secret-2026"
```

### 2) Standalone Admin App (`tripit-admin/.env.local`)
Copy `tripit-admin/.env.example` to `tripit-admin/.env.local` and fill in the **exact same** Supabase keys and `REVALIDATE_SECRET`:

```env
NEXT_PUBLIC_SUPABASE_URL="https://YOUR-PROJECT.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="YOUR-ANON-KEY"
NEXT_PUBLIC_PUBLIC_SITE_URL="http://localhost:3000"
REVALIDATE_SECRET="tripit-revalidate-secret-2026"
```

---

## Step 3: Install Dependencies & Run Both Apps (Windows PowerShell)

Open **Terminal 1** in VS Code (for the public website):

```powershell
cd tripit-web
npm install
npm run dev
```

Open **Terminal 2** in VS Code (for the standalone Admin Studio):

```powershell
cd tripit-admin
npm install
npm run dev
```

- Public Website: `http://localhost:3000`
- Company Admin Studio: `http://localhost:3001` (redirects automatically to `/login`)

---

## Step 4: Verify Everything Works

1. Open `http://localhost:3001` → sign in with the email & password you created in Supabase.
2. Change any number (e.g., `students` or `trips`), edit a section headline, or upload a new photo → click **Save**.
3. Refresh `http://localhost:3000` → your changes appear immediately!
4. Test the custom **404 page** by visiting `http://localhost:3000/anything-invalid`.
5. Test the **Next.js APIs**:
   - `http://localhost:3000/api/content`
   - `http://localhost:3000/api/trips`
   - `http://localhost:3000/api/destinations`
   - `http://localhost:3000/api/gallery`
6. Run `npm run check` inside `tripit-web` (lint + typecheck + format + unit tests) and `npm run typecheck` inside `tripit-admin`.

---

## Production Deployment

Deploy `tripit-web` and `tripit-admin` as **two separate Vercel projects** (e.g. `tripit.eg` for the public site and `admin.tripit.eg` for the company). Set `NEXT_PUBLIC_PUBLIC_SITE_URL="https://tripit.eg"` in `tripit-admin` so saving in the admin panel triggers instant cache revalidation on the live site.
