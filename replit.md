# Subforme

A **prepaid service codes** web app. Users prepay providers (food, cafe, groceries, auto, cinema) and receive single-use codes by email. No cash or card needed at point of service.

## Tech Stack
- React 18 + Vite (port 5000)
- React Router v6
- Plain CSS with CSS variables (no external UI library)

## Design System
All design tokens live in `src/index.css` as CSS custom properties:
- `--primary`: #4F46E5 (indigo)
- `--accent`: #F97316 (orange)
- `--bg`: #F8FAFC, `--surface`: #FFFFFF
- `--text`: #0F172A, `--text-secondary`: #64748B
- Inter font (Google Fonts)

## Routes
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

## Global Components (rendered in App.jsx outside Routes)
- `Header.jsx` — sticky top navbar with logo, nav links, coins badge
- `Footer.jsx` — dark footer with links and newsletter form
- `Spider.jsx` — hidden spider game modal (disappear-me class)
- `Signout.jsx` — logout confirmation modal

## Project State
- V1 frontend scaffolded with placeholder data
- No backend connected yet
- Auth not wired up (logout button hidden via `.disappear-me`)
- Coins always shows 0 (static)
