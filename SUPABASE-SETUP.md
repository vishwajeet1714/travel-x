# TRAVEL X — Supabase backend setup

This project already contains client-side Supabase integration. This setup adds a real PostgreSQL table and image storage for community destination submissions.

## 1. Create a Supabase project
1. Sign in at https://supabase.com/ and create a new project.
2. Choose a project name (for example `travel-x`) and a strong database password.
3. Wait for the database to finish provisioning.

## 2. Create the database and storage
1. Open the project’s **SQL Editor**.
2. Open `supabase/setup.sql` from this repository.
3. Paste the complete SQL into the editor and run it.
4. The script creates `public.community_places`, row-level security policies, and the `community-photos` storage bucket.

## 3. Add the browser-safe project credentials
1. In Supabase, open **Project Settings → API** (or **Connect** / API Keys, depending on dashboard layout).
2. Copy the Project URL and the **publishable/anon public key**.
3. Edit `config/supabase-config.js` and replace the empty values:

```js
window.MH_SUPABASE_CONFIG = {
  url: "https://YOUR-PROJECT-REF.supabase.co",
  anonKey: "YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY"
};
```

The publishable/anon key is designed for browser use when Row Level Security is enabled. **Never use the service_role or secret key in this file.**

## 4. Deploy the updated project
Commit and push the updated files to the connected GitHub repository. Vercel should automatically create a new deployment. If automatic deployment is disabled, open the Vercel project and deploy the latest commit.

## 5. Test the backend
1. Open the live website and submit a test destination with a small JPG, PNG or WebP photo (photo optional).
2. In Supabase → Table Editor → `community_places`, confirm a new row appears with `status = pending`.
3. In Supabase → Storage → `community-photos`, confirm uploaded images appear.
4. To publish a submission, change its status to `approved` in the table editor. Refresh the website; approved submissions should load from Supabase.

## Security and moderation notes
- Public visitors can submit rows only with `status = pending`.
- Visitors can read only approved destinations.
- The storage bucket allows public image viewing and anonymous uploads under `community/`.
- The SQL limits image uploads to 5 MB and JPG/JPEG/PNG/WebP MIME types.
- This is a lightweight public-submission setup. Before a high-traffic production launch, add CAPTCHA/rate limiting and an authenticated admin workflow.
- Itinerary planning remains browser-local (`localStorage`); it is not synced to a user account.

## What changes in the app
- With valid Supabase URL and public key, community submissions are uploaded to Supabase Storage and recorded in PostgreSQL as pending.
- The website reads approved community submissions from the database.
- Without credentials, the existing local browser fallback remains available.
