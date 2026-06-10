# VisualOut Supabase Backend

VisualOut now uses Supabase instead of a custom Node.js backend.

## What Supabase Handles

- Email/password signup and login
- Email verification
- Forgot password and password reset
- Google login
- User profiles
- Templates and versions
- Published templates
- Subscriptions and future paid plans
- User settings
- Uploaded images, icons, thumbnails, and assets
- Row Level Security so users only access their own private data

## Setup

1. Create a Supabase project.
2. Open the Supabase SQL editor.
3. Run `supabase/schema.sql`.
4. In Supabase Authentication settings, enable:
   - Email provider
   - Confirm email
   - Google provider
5. In Supabase Storage, confirm these buckets exist:
   - `visualout-assets`
   - `visualout-public`
6. Open `supabase-client.js` in the project root.
7. Replace:

```js
const SUPABASE_URL = "https://YOUR-PROJECT.supabase.co";
const SUPABASE_ANON_KEY = "YOUR-SUPABASE-ANON-KEY";
```

with your real Supabase project URL and anon key.

## Making Yourself Admin

After creating your own account, run this in the Supabase SQL editor:

```sql
update public.user_profiles
set role = 'admin'
where email = 'your-email@example.com';
```

Admin pages use Supabase RPC functions and never expose service-role keys in the browser.

## Running Locally

You only need the frontend preview server:

```powershell
node preview-server.mjs 5502
```

Open:

```text
http://127.0.0.1:5502
```

No separate backend server is needed anymore.
