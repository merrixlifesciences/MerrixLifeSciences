# Merrix admin panel: setup

The admin panel lives at **/admin**. It manages products, categories, orders,
website enquiries and photos. Data is stored in **Supabase** and photos in
**ImageKit**. Until you finish this guide the website keeps working with the
built-in product list.

## 1. Supabase (database and login)

1. Create a free project at https://supabase.com.
2. Open **SQL Editor -> New query**, paste all of `supabase/schema.sql`, press **Run**.
   This creates the tables, the security rules, and loads your current 8 products.
3. Open **Authentication -> Sign In / Providers -> Email** and switch **off**
   "Allow new users to sign up". Only people you add yourself should be able to log in.
4. Open **Authentication -> Users -> Add user -> Create new user**. Enter your email and a
   strong password, and tick **Auto Confirm User**.
5. Make that user an admin. In the SQL Editor run (change the email):

   ```sql
   insert into public.admin_users (user_id, email)
   select id, email from auth.users where email = 'you@example.com';
   ```

   Repeat for every team member who should get access.
6. Open **Project Settings -> API**. Copy the **Project URL** and the **anon public** key.

Do **not** use the `service_role` key anywhere in this project.

## 2. ImageKit (photos)

1. Create a free account at https://imagekit.io.
2. Open **Developer options**. Copy the **URL endpoint** (looks like
   `https://ik.imagekit.io/your_id`) and the **Private key**.

## 3. Add the keys

Locally: copy `env.example` to `.env.local` and fill it in, then restart `npm run dev`.

On Vercel: **Project -> Settings -> Environment Variables**. Add the same four names,
then redeploy.

| Name | Where it comes from |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon public key |
| `IMAGEKIT_URL_ENDPOINT` | ImageKit URL endpoint |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private key (secret) |

## 4. Use it

Open `/admin` and sign in.

- **Products**: add, edit, delete. Only **published** products show on the website.
- **Orders**: record a sale. Stock goes down when you create the order and comes back if you cancel it.
- **Enquiries**: messages from the website contact form.
- **Media library**: all uploaded photos.

## How it is kept safe

- Every table has Row Level Security. The public can only read published products and categories, and send an enquiry.
- Everything else needs a signed-in user who is in `admin_users`.
- Every admin page and action checks this again on the server.
- Uploads go through an admin-only route that checks the file type, the size (4 MB) and the folder. The ImageKit private key never reaches the browser.
