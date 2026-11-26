# Redeem Quote & Order Management System (RQOMS)

> **Repository Name:** `redeem-quote-order-management`  
> **Enterprise Profile:** Redeem Industry — Biodegradable Bag and Cover Manufacturer, Hanumakonda, Telangana, India.  
> **Context:** Industrial web platform built as an internship technical solution for digitizing client enquiries, commercial quotations, shop-floor order tracking, and sales analytics.

---

## 🌿 Project Overview

**Redeem Industry** is a leading biodegradable packaging manufacturer based in Plot No. 186, IDA Rampur, Hanumakonda, Telangana. The enterprise manufactures CPCB-certified compostable plastic alternatives spanning 8 key product categories. 

Historically, potential customers and retailers had to submit generic enquiries via static contact forms with zero automated quotation feedback or order tracking. Staff struggled with manual calculation of GST, volume discounting, and tracking order progress across plant machinery.

**RQOMS (Redeem Quote & Order Management System)** resolves this by providing:
1. **Public-Facing Portal:** An eco-themed showcase of all 8 biodegradable product lines, an automated quotation generator with 10-digit Indian phone validation, and a live tracking portal with a status timeline.
2. **Staff & Manager Management Console:** Role-based access (Staff vs General Manager), interactive KPI dashboard, search & filterable quotation table, editable line-item pricing engine, automatic GST calculation (18%), instant one-click professional PDF quotation generation with company letterhead, production order status management, and CSV reporting.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React 18** | High-performance component architecture |
| **Vite 5** | Ultra-fast build tool and local development server |
| **Tailwind CSS 3** | Earthy, green-themed responsive UI design with dark mode support |
| **React Router v6** | Single Page Application (SPA) declarative client-side routing |
| **Zustand + Persist** | Global state management persisted seamlessly in `localStorage` |
| **Recharts** | Interactive SVG analytics (monthly quotes, product demand distribution, revenue trend) |
| **jsPDF + AutoTable** | Client-side vector PDF generation for official quotations |
| **Lucide React** | Clean, accessible iconography |
| **React Hook Form + Zod** | Robust client-side validation with Indian phone pattern regex |
| **React Hot Toast** | Non-blocking user feedback alerts |

---

## 🔑 Demo Access Credentials

The administrative console features simulated role-based access control. On the login screen (`/admin/login`), click either demo credential card to autofill:

| Role | Username | Password | Capabilities |
| :--- | :--- | :--- | :--- |
| **Sales Staff** | `admin` | `admin123` | View quotes, update status, edit line item pricing, add internal notes, view orders and customers. |
| **General Manager** | `manager` | `manager123` | All staff capabilities **plus**: Delete quotes, modify GST %, access executive analytics/reports, update company settings, and reset seed data. |

> **Security Note:** This authentication is implemented client-side for demonstration and academic evaluation purposes. In production, connect this to an authenticated OAuth / JWT backend (e.g., Supabase or Node.js + Express).

---

## 📦 Product Lines Manufactured

1. **Carry Bags:** D-cut and W-cut grocery carry bags (1/2 kg to 15 kg).
2. **Packing Covers:** Barrier pouches for dry fruits, pulses, and grocery packing.
3. **Milk Pouches:** Cold liquid packaging (500 ml & 1 L) with UV barrier.
4. **Shopping Mall Covers:** Apparel and textile loop-handle covers (S to XL).
5. **Jute Bags:** Natural fiber conference bags, gift totes, and customized merchandise.
6. **Garbage Covers:** Heavy-duty compostable waste bags (S, M, L, XL).
7. **Nursery Covers:** Root aeration sapling covers with drainage perforations.
8. **Kirana Packing Covers:** Daily transparent grocery provision bags (100 g to 10 kg).

---

## 🚀 Quickstart & Setup

### Prerequisites
- Node.js (version 18 or higher recommended)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/pradeepA51511/redeem-quote-order-management.git

# Enter project root
cd redeem-quote-order-management

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will start at `http://localhost:5173`.

### Production Build

```bash
# Create optimized production build
npm run build

# Preview build locally
npm run preview
```

---

## 📁 Project Directory Structure

```
redeem-quote-order-management/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   └── ProtectedRoute.jsx         # Guard for staff and manager-only routes
│   │   └── layout/
│   │       ├── AdminLayout.jsx            # Admin console sidebar + shell
│   │       ├── Footer.jsx                 # Public footer with company address
│   │       ├── Navbar.jsx                 # Public responsive header + dark mode
│   │       └── PublicLayout.jsx           # Public pages wrapper
│   ├── data/
│   │   ├── constants.js                   # Products catalog & company metadata
│   │   └── seedData.js                    # 20 realistic historical seed quotes
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── CustomersPage.jsx          # Dynamic client directory
│   │   │   ├── DashboardPage.jsx          # KPI cards + 3 Recharts graphs
│   │   │   ├── LoginPage.jsx              # Role-based demo login
│   │   │   ├── OrdersPage.jsx             # Active production order tracker
│   │   │   ├── QuoteDetailPage.jsx        # Line-item pricing, PDF & notes
│   │   │   ├── QuotesListPage.jsx         # Filterable, sortable, bulk-action list
│   │   │   ├── ReportsPage.jsx            # Date-filtered summary tables & CSV
│   │   │   └── SettingsPage.jsx           # GST & company settings
│   │   └── public/
│   │       ├── ContactPage.jsx            # Rampur plant address & map placeholder
│   │       ├── HomePage.jsx               # Eco-hero, 8 products grid, impact counters
│   │       ├── NotFoundPage.jsx           # 404 page
│   │       ├── ProductsPage.jsx           # Filterable products catalogue
│   │       ├── RequestQuotePage.jsx       # Validation form + ID confirmation
│   │       └── TrackQuotePage.jsx         # Live status stepper & timeline
│   ├── store/
│   │   └── useStore.js                    # Zustand store with persistence
│   ├── utils/
│   │   ├── formatters.js                  # Indian Currency, Date & CSV helpers
│   │   └── pdfGenerator.js                # jsPDF commercial quote generator
│   ├── App.jsx                            # Route definitions
│   ├── index.css                          # Tailwind CSS setup
│   └── main.jsx                           # App entry point
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json                            # SPA client-side rewrite configuration
├── vite.config.js
└── README.md
```

---

## 📸 Screenshots & UI Walkthrough

*(Take screenshots from your browser after running `npm run dev` and save under an `assets/` or `docs/` directory)*

- **Home Page:** Hero banner highlighting local manufacturing in Telangana, certified biodegradable stats, and 8 product cards.
  - `![Home Page](docs/screenshots/home.png)`
- **Request A Quote Form:** Indian 10-digit phone number validation, product line selection, dynamic size specs, and tracking ID generation.
  - `![Request A Quote](docs/screenshots/quote_form.png)`
- **Track Order:** Status progress timeline (*New > Quoted > Accepted > In Production > Delivered*).
  - `![Track Order](docs/screenshots/track_order.png)`
- **Admin Dashboard:** Visual KPI metric tiles, monthly volume bar chart, product line pie chart, and revenue curve.
  - `![Admin Dashboard](docs/screenshots/admin_dashboard.png)`
- **Quotation Generator (PDF):** Generated PDF quotation featuring Redeem Industry letterhead, GSTIN, line-item table, and legal terms.
  - `![PDF Quote](docs/screenshots/quote_pdf.png)`
