# CBH frontend — core features & backend integration

This document summarizes what the Cambodia Business Hub frontend implements and which API routes your backend should expose (`NEXT_PUBLIC_API_URL`, default `http://localhost:4000`).

## Routes (App Router)

| Path | Purpose |
|------|---------|
| `/` | Homepage |
| `/about`, `/contact` | Marketing |
| `/businesses` | Explore all local businesses (directory) |
| `/startups` | Directory filtered for startups |
| `/smes` | Directory filtered for SMEs |
| `/companies` | Directory filtered for companies |
| `/startups/[id]` | Business profile + quick connect + guided request |
| `/how-it-works` | Step-by-step explanation |
| `/leaderboard` | Optional buyer leaderboard |
| `/bookmarks` | Saved listings |
| `/inbox` | Messages (logged in) |
| `/dashboard` | Login (Buyer / Startup tabs; supports `redirect`, `purpose`, `guided`) |
| `/forgot-password` | Password reset request form |
| `/dashboard/register` | Business registration |
| `/customer/register` | Buyer / investor registration |
| `/customer/dashboard` | Buyer: overview, messages, rewards, proof upload, account |
| `/onboarding` | Buyer guided tour (sets `localStorage` `cbh_onboarding_done`) |
| `/dashboard/overview` | Startup dashboard |
| `/admin`, `/admin/dashboard` | Admin |

## Directory API query params

The listing calls `GET /api/v1/startups?...` with optional:

- `page`, `limit`, `search`, `industry`, `fundingStage`
- `businessType` — `startup` \| `sme` \| `company`
- `verified` — truthy when “verified only”
- `bulkCapable`, `investmentEnabled`
- `ecoLevel` — e.g. `basic`, `eco-friendly`, `highly-sustainable`

The UI also client-filters when the API does not narrow results.

## Structured connection requests

`POST /api/v1/connections` body includes the existing fields plus optional:

- `structured` — object with `requestKind`: `buy` \| `collaborate` \| `invest` and type-specific fields (product, quantity, dates, organization, shared vision, investor type, etc.)
- `emailConfirmed` — boolean (user checked preview confirmation)

## Buyer / gamification / proof

| Method | Path | Notes |
|--------|------|--------|
| GET | `/api/v1/buyers/me/rewards` | Points, badges, activity counts |
| POST | `/api/v1/buyers/me/purchase-proofs` | `multipart/form-data` (e.g. field `file`, optional `notes`) |
| POST | `/api/v1/buyers/me/feedback` | e.g. `startupId`, `rating`, `comment` |
| GET | `/api/v1/buyers/leaderboard?limit=20` | Rankings |

Frontend tolerates missing endpoints with fallbacks where noted in UI.

## Auth

- Existing: login, refresh, register, `change-password`, `logout`, `me`.
- **Forgot password:** `POST /api/v1/auth/forgot-password` with `{ email }`.

Social login (Google, Telegram, Facebook) is UI-only until backend provides OAuth URLs or callbacks.

## Startup profile extensions

- `PATCH /api/v1/startups/:id/investment` — investment profile (investment-ready toggle, goals, stage, etc.)
- `PATCH /api/v1/startups/:id/bulk` — bulk / wholesale settings

## Admin

| Method | Path | Notes |
|--------|------|--------|
| GET | `/api/v1/admin/reports?range=30d\|90d\|12m` | Grant / engagement summary |

Placeholders in the admin UI describe suggested `GET /api/v1/admin/users` and analytics routes.

## Key frontend files

- Directory: `components/directory/BusinessDirectoryView.tsx`
- Guided request: `components/startup/GuidedRequestModal.tsx`
- Connection client: `services/connectionService.ts` (`structured`, `emailConfirmed`)
- Buyer: `services/buyerService.ts`
- Admin reports: `services/adminService.ts` (`getReports`)
- Startup investment/bulk UI: `components/dashboard/InvestmentBulkPanel.tsx`
- Buyer dashboard: `app/customer/dashboard/page.tsx`

---

*Generated for Cambodia Business Hub (cbh-fe). Update this file as your backend evolves.*
