# Subforme

A **prepaid service codes** web app. Users prepay providers (food, cafe, groceries, auto, cinema) and receive single-use codes by email. No cash or card needed at point of service.

## Tech Stack
- **Frontend**: React 18 + Vite (port 5000) — customer-facing SPA
- **Backend**: Express.js (port 8000) — serves HTML pages + API stubs
- React Router v6, plain CSS with CSS variables (no external UI library)

## Design System
All design tokens live in `src/index.css` as CSS custom properties:
- `--primary`: #4F46E5 (indigo)
- `--accent`: #F97316 (orange)
- `--bg`: #F8FAFC, `--surface`: #FFFFFF
- `--text`: #0F172A, `--text-secondary`: #64748B
- Inter font (Google Fonts)

## React Routes (port 5000)
| Path | Component | Description |
|---|---|---|
| `/` | Content.jsx | Home: hero, categories, providers, how-it-works |
| `/offers` | Offers.jsx | Browse provider cards with filter tabs |
| `/dashboard` | Dashboard.jsx | User profile, cart, wishlist, active subs |
| `/subs` | Subs.jsx | Subscription list with reveal codes + verify shortcut |
| `/voucher` | Voucher.jsx | Buy voucher bundles (coin pricing) |
| `/readmore` | Readmore.jsx | Provider detail + proceed to booking |
| `/bookings` | Bookings.jsx | Booking form → confirms to /paid |
| `/paid` | Paid.jsx | Success confirmation page |
| `/verify` | Verify.jsx | Provider-side code verification form |
| `/login` | Login.jsx | Customer login form |
| `/register` | Register.jsx | Customer registration form |

## Backend Routes (port 8000)
| Path | Description |
|---|---|
| `GET /` | Landing page (marketing) |
| `GET /login` | Customer login HTML |
| `GET /vendor-login` | Vendor/provider login HTML |
| `GET /register` | Customer register HTML |
| `GET /vendor-dashboard` | Provider dashboard HTML |
| `GET /faqs` | FAQ page HTML |
| `GET /providers` | Public providers listing HTML |
| `POST /api/v1/auth/login` | Customer login API stub |
| `POST /api/v1/auth/register` | Customer register API stub |
| `POST /api/v1/auth/vendor-login` | Vendor login API stub |

## Global Components (rendered in App.jsx outside Routes)
- `Header.jsx` — sticky top navbar; shows Login/Register buttons on auth pages, full profile dropdown on all other pages
- `Footer.jsx` — dark footer with links and newsletter form
- `Spider.jsx` — 🕷️ hidden spider game modal (footer easter egg)
- `Signout.jsx` — logout confirmation modal

## Backend File Structure
```
backend/
  server.js           — Express app, routes HTML files, port 8000
  package.json
  routes/router.js    — API route handlers (/api/v1/*)
  middleware/async.js — asyncWrapper utility
  views/
    landing.html      — Marketing landing page
    login.html        — Customer login
    login2.html       — Vendor login
    register.html     — Customer register
    vendorD.html      — Vendor dashboard (reveal-code functionality)
    faqs.html         — FAQ accordion page
    providers.html    — Public providers grid with search/filter
  public/             — Static assets
```

## Project State
- Full frontend UI complete with Indigo design system
- Backend HTML pages all redesigned to match Subforme design system
- React Login/Register pages at `/login` and `/register`
- Header shows Login/Register buttons on auth pages, profile dropdown elsewhere
- Coins always shows 0 (static — needs auth wiring)
- API routes are stubs — need MongoDB/mongoose connection
- Auth not yet wired up end-to-end (no JWT/session)
