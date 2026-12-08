# NexCart

A full-stack Next.js e-commerce application with storefront, cart, wishlist, checkout, orders and an admin panel.

## Tech stack

- Next.js App Router, TypeScript, Tailwind CSS
- MongoDB and Mongoose
- Auth.js Credentials and Google
- Zustand with localStorage persistence
- React Hook Form and Zod
- Server Actions and Route Handlers

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local`
3. Set `MONGODB_URI` and `AUTH_SECRET`; add Google credentials optionally
4. `npm run seed`
5. `npm run dev`

## Test admin

- Email: `admin@nexcart.test`
- Password: `Admin@123`

No UI allows a normal user to select or change to the ADMIN role.

## Status transitions

PENDING -> CONFIRMED / REJECTED / CANCELLED (ADMIN, or user cancel); CONFIRMED -> SHIPPED / REJECTED / CANCELLED; SHIPPED -> DELIVERED; DELIVERED -> RETURN_REQUESTED by the user within 7 days; RETURN_REQUESTED -> RETURNED / RETURN_REJECTED.

## Revenue rules

DELIVERED creates a positive SALE entry. RETURNED creates a negative REFUND entry. PENDING, CONFIRMED, SHIPPED, CANCELLED and REJECTED do not affect revenue.

## State management

Zustand provides instant cart and wishlist state and is persisted with `persist` for guests. React local state remains local for forms and UI behavior. No provider is required because Zustand stores are module-level hooks. MongoDB and product server responses remain the business-data source of truth, not Zustand.

On login, guest cart items merge with the database cart, invalid/inactive products are removed and quantities are stock-capped. The merged data replaces Zustand. Subsequent changes are saved to MongoDB. Logout clears only local guest/cache state; the database cart remains available for later login.

## Verification

- `npm run test` runs order-transition and date-range unit tests.
- `npm run lint` runs ESLint.
- `npm run build` runs the Next.js production build.
- `npm run seed` creates the test products and first admin.

## Screenshots and deployment

Add storefront and admin screenshots to `public/images/screenshots/` before submission, then update this section with links.

Deploy to Vercel and use MongoDB Atlas for production. Set the variables from `.env.example` in the Vercel project settings and never commit `.env.local`.
