# Amar Pathar

**Authentic Indian products. Fresh from our roots.**

Amar Pathar is a mobile-first marketplace concept connecting customers with Indian farmers, traditional food makers, and regional producers. The storefront and **initial customer/admin authentication foundation** are implemented; the broader catalog, checkout, and operations workflows remain planned work.

## What works in this phase

- Responsive marketplace homepage with category navigation, product collections, origin storytelling, reviews, and newsletter signup.
- Curated product and category model in `src/lib/catalog.ts`, including INR prices, regional origins, producer names, ratings, and packaging units.
- Client-side product search and category filtering.
- Add/remove basket quantities, subtotal calculation, and wishlist toggles.
- Indian PIN-code format validation and a delivery-location selector.
- Supabase email/password customer registration and sign-in, with email confirmation support.
- Separate administrator sign-in entry and server-verified administrator role checks.
- Protected customer account and admin landing pages, with sign-out.
- Metadata and Open Graph defaults for the storefront.

The catalog is currently sample data. Basket, wishlist, location, and newsletter state are browser-session interactions only; they are not persisted or connected to inventory, delivery services, or a payment provider. Do not treat the sample ratings, producer stories, prices, or availability as verified commercial data.

## Technology

- Next.js App Router, React, and TypeScript
- Tailwind CSS 4 foundation with custom responsive storefront styles
- Lucide icons
- Supabase Auth and Postgres Row Level Security for account roles

## Run locally

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configure customer and admin sign-in

1. Create a Supabase project and copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to your project URL and publishable key, then restart the dev server.
3. Apply `supabase/migrations/20261210000000_auth_profiles.sql` using the Supabase CLI or SQL editor.
4. Configure Supabase Auth email confirmation and the allowed redirect URLs for your local and production app, including `/auth/callback`.
5. Register a customer from `/login`. New profiles are assigned `customer` by a database trigger; the browser cannot assign its own role.
6. To provision an administrator, create their account through the trusted registration flow, then run the commented profile-promotion statement in the migration with their verified account email.
7. Open `/login?mode=admin` to sign in as an administrator. `/admin` verifies the authenticated user's database profile on the server; choosing the admin tab does not grant access.

The Supabase publishable key is intended for browser use and is restricted by RLS. Never place a secret/service-role key in `NEXT_PUBLIC_*` variables or browser code. Admin role assignment is intentionally restricted to a trusted database operator. Storefront and admin pages are not yet a full commerce or management system.

## Checks

```bash
npm run lint
npm run build
```

## Project map

```text
src/
  app/
    globals.css     Brand tokens, responsive layout, and component styling
    layout.tsx      Root layout and SEO metadata
    page.tsx        Storefront homepage and Phase 1 interactions
    login/          Customer registration and customer/admin sign-in
    account/        Protected customer account landing page
    admin/          Protected, role-checked admin landing page
    auth/           Confirmation callback and sign-out handlers
  lib/
    catalog.ts      Typed sample product and category data
    supabase/       Browser and server Supabase clients
  proxy.ts          Supabase session refresh for auth routes
supabase/
  migrations/       Profile roles, RLS policy, and customer-profile trigger
```

## Deployment

The storefront can be deployed as a Next.js application on Vercel:

1. Import this project directory (`amar-pathar-app`) into Vercel.
2. Keep the framework preset set to Next.js and use the default build command (`npm run build`).
3. Configure the project's Node.js runtime to 20.9 or newer.
4. Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Vercel for authentication. Add Razorpay, email, and delivery variables only when those integrations are implemented. Never expose service-role or payment secrets to browser code.
5. Replace the illustrative product records and externally hosted sample photography with approved seller catalog data and managed product images before launch.

## Planned implementation phases

1. Storefront and brand foundation (implemented).
2. Supabase authentication and initial role profiles (implemented); managed product catalog remains.
3. Persistent cart, checkout, inventory reservation, and verified Razorpay payments.
4. Customer profiles, addresses, order history, and order lifecycle.
5. Admin operations, moderation, inventory, and analytics.
6. Seller onboarding, approval, listings, fulfilment, and payouts.
7. Security review, workflow testing, SEO, and production deployment readiness.

Customer sign-in and basic role-protected landing pages are implemented. Customer order/address management, admin operations, seller payouts, payments, and the rest of the commerce database are not yet implemented.
