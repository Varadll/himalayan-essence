# CLAUDE.md

## Project Overview

Himalayan Essence — Restaurant website for an authentic Indian & Himalayan restaurant in Galway, Ireland. Features online ordering (delivery + collection), table reservations, and admin dashboard.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Backend:** Supabase (Auth, PostgreSQL, Storage, Realtime)
- **Payments:** Stripe
- **Email:** Resend
- **State:** Zustand (cart), React Context (auth)
- **Animations:** Framer Motion
- **Icons:** lucide-react

## Commands

```bash
npm run dev      # Start dev server (Turbopack)
npm run build    # Production build
npm run lint     # ESLint
npm start        # Production server
```

## Architecture

### Project Structure
```
src/
├── app/           # Next.js App Router pages
├── components/
│   ├── layout/    # Header, Footer
│   ├── home/      # Home page sections
│   └── ui/        # Reusable UI components
├── constants/     # App-wide constants
├── lib/           # Supabase client, utilities
├── store/         # Zustand stores
└── types/         # TypeScript type definitions
```

### Auth Flow
- `src/lib/supabase.ts` — Two clients: `supabase` (anon, browser) and `getSupabaseAdmin()` (service role, server-only)
- Roles: `admin` | `customer` — stored in `profiles` table
- Admin access required for dashboard routes

### Design Theme
- Dark luxurious: dark green (#1a3a2a), gold (#c9a84c), cream (#f5f0e8)
- Fonts: Playfair Display (headings) + Inter (body)

### Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
RESEND_API_KEY=
NEXT_PUBLIC_GOOGLE_MAPS_KEY=
```

## Important Notes
- Performance is top priority — use SSG/ISR, Server Components, minimal client JS
- Restaurant is in Galway, Ireland — currency is EUR (€)
- Delivery: flat fee across Galway
- English only
- Docker deployment supported via standalone output
