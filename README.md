# Quote & Order Management

A React prototype for a packaging manufacturer's quotation workflow: collect an enquiry, prepare a priced quote, export a PDF, track order status and review sales summaries.

Built as an internship project around Redeem Industry's packaging domain. **This repository is a browser-based demonstration, not evidence of a production deployment or measured business impact.**

## Demo workflow

1. Open the public catalogue and submit a quote request.
2. Use the generated tracking ID to view its progress in the same browser.
3. Sign in through a demo card at `/admin/login`.
4. Open the quotation, adjust line items, discount and GST, then generate a PDF.
5. Update its status and inspect the dashboard and CSV reports.

| Area | Implementation |
| --- | --- |
| Public portal | Product catalogue, enquiry form and tracking screen |
| Staff console | Quotes, pricing, notes, customers and order status |
| Manager demo | Additional reporting, settings and deletion controls |
| Reporting | Recharts visualizations, CSV export and jsPDF quotations |
| Persistence | Zustand store persisted in browser `localStorage` |

## Run locally

Use Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. To check the release build:

```bash
npm run build
npm run preview
```

The lockfile records dependency resolution. `vercel.json` contains the SPA rewrite configuration; no live deployment URL is claimed here.

## Demo accounts

| Role | Username | Password |
| --- | --- | --- |
| Staff | `admin` | `admin123` |
| Manager | `manager` | `manager123` |

These are public demo values embedded in client-side code. The roles demonstrate interface behavior and do not provide a security boundary. Use sample enquiries only.

## Architecture and tradeoffs

React Router selects public and admin screens. Components read and update a Zustand store, which persists quotes, settings and demo login state in `localStorage`. PDF and CSV exports run in the browser.

This makes the prototype easy to run without a backend. It also means records are specific to a browser, users can inspect or modify them, and two staff members do not share a reliable database. A tracking ID created on one device is not a cross-device production tracking service.

| Path | Responsibility |
| --- | --- |
| `src/pages/public/` | Catalogue, enquiry and tracking screens |
| `src/pages/admin/` | Dashboard, quotes, orders, customers and reports |
| `src/store/useStore.js` | State and local persistence |
| `src/data/` | Catalogue, company configuration and seed examples |
| `src/utils/` | Formatting, CSV and PDF generation |

## Next engineering steps

- Move quotes and pricing to a backend API with database persistence.
- Enforce authentication and role permissions on the server.
- Calculate and validate amounts on the server, with an audit history.
- Add tests for rounding, discounts, GST and allowed status transitions.
- Capture real screenshots and a short demo after validating the complete workflow.

The internship report and viva notes are supporting academic material. Product behavior should be verified against the code and running demo; company claims and sample data are not independently certified by this repository.
