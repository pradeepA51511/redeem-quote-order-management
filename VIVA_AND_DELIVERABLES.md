# Project Deliverables: Deployment, Git, Testing & Viva Presentation

This document contains Deliverables 4, 5, 6, and 8 for the **Redeem Quote & Order Management System (RQOMS)**.

---

## Part 1: Git Repository Commands & Commit History

Use these commands in PowerShell or Git Bash to initialize the repository, commit all files incrementally, and push to GitHub:

```powershell
# 1. Initialize git repository
git init

# Commit 1: Project Scaffolding
git add package.json vite.config.js tailwind.config.js postcss.config.js vercel.json .gitignore index.html
git commit -m "feat(scaffold): initialize React 18 + Vite + Tailwind CSS project with Vercel SPA configuration"

# Commit 2: Constants & Seed Data
git add src/data/constants.js src/data/seedData.js
git commit -m "feat(data): add Redeem Industry 8 product lines, company metadata, and 20 historical seed quotes"

# Commit 3: Zustand Store & Utilities
git add src/store/useStore.js src/utils/formatters.js src/utils/pdfGenerator.js
git commit -m "feat(store): configure Zustand store with localStorage persistence, formatters, and jsPDF generator"

# Commit 4: Layouts & Public Navigation
git add src/components/layout/Navbar.jsx src/components/layout/Footer.jsx src/components/layout/PublicLayout.jsx src/components/auth/ProtectedRoute.jsx
git commit -m "feat(layout): implement public responsive navigation, eco-themed footer, and role-based route guard"

# Commit 5: Public Website Pages
git add src/pages/public/HomePage.jsx src/pages/public/ProductsPage.jsx src/pages/public/RequestQuotePage.jsx src/pages/public/TrackQuotePage.jsx src/pages/public/ContactPage.jsx src/pages/public/NotFoundPage.jsx
git commit -m "feat(public): build public pages including quote request with Indian phone validation and live order tracker"

# Commit 6: Admin Shell & Dashboard
git add src/components/layout/AdminLayout.jsx src/pages/admin/LoginPage.jsx src/pages/admin/DashboardPage.jsx
git commit -m "feat(admin): build admin sidebar shell, demo role authentication, and Recharts KPI dashboard"

# Commit 7: Quotation Management & Commercial Pricing
git add src/pages/admin/QuotesListPage.jsx src/pages/admin/QuoteDetailPage.jsx src/pages/admin/OrdersPage.jsx
git commit -m "feat(quotes): implement quotes table with filters, editable line-item pricing engine, and orders progress board"

# Commit 8: Customer Directory, Reports, Settings & Documentation
git add src/pages/admin/CustomersPage.jsx src/pages/admin/ReportsPage.jsx src/pages/admin/SettingsPage.jsx src/App.jsx src/main.jsx src/index.css README.md INTERNSHIP_REPORT.md
git commit -m "docs: finalize customer directory, manager reports, system settings, documentation, and viva prep"

# 2. Rename branch to main
git branch -M main

# 3. Add remote
git remote add origin https://github.com/pradeepA51511/redeem-quote-order-management.git

# 4. Push to GitHub
git push -u origin main
```

---

## Part 2: Step-by-Step Vercel & Netlify Deployment Guide

### Option A: Vercel Deployment (Recommended)

1. **Push to GitHub:** Ensure your code is pushed to your GitHub repository `redeem-quote-order-management`.
2. **Log in to Vercel:** Visit [https://vercel.com](https://vercel.com) and log in with your GitHub account.
3. **Import Project:**
   - Click **"Add New..."** → **"Project"**.
   - Under "Import Git Repository", find `redeem-quote-order-management` and click **"Import"**.
4. **Configure Project:**
   - **Framework Preset:** Vite (Vercel automatically detects this).
   - **Root Directory:** `./`
   - **Build Command:** `vite build`
   - **Output Directory:** `dist`
5. **SPA Routing Support:** The included `vercel.json` automatically rewrites all routes `/(.*)` to `/index.html`, ensuring URLs like `/track` and `/admin/quotes` work on direct browser refresh.
6. **Deploy:** Click **"Deploy"**. Within 45 seconds, your live production URL (e.g., `https://redeem-quote-order-management.vercel.app`) will be active.

---

### Option B: Netlify Deployment (Alternative)

1. **Log in to Netlify:** Visit [https://netlify.com](https://netlify.com) and connect with GitHub.
2. **Import Repository:** Click **"Add new site"** → **"Import an existing project"** and select `redeem-quote-order-management`.
3. **Build Settings:**
   - **Base directory:** Leave empty
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. **SPA Rewrite:** In Netlify, SPA redirects are configured by creating a `public/_redirects` file with the rule:  
   `/*    /index.html   200`
5. **Deploy:** Click **"Deploy site"** to launch.

---

## Part 3: Manual Testing Checklist (10 Test Cases)

| Test Case ID | Test Scenario | Steps to Reproduce | Expected Result | Pass/Fail |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | **Public Quote Submission** | Navigate to `/request-quote`. Enter valid name, 10-digit mobile `9848011223`, select "Carry Bags", enter quantity 150 kg, check custom printing, and click submit. | Confirmation card displays generated ID (e.g. `RQ-0021`) with working copy button. Status set to "New". | **PASS** |
| **TC-02** | **Indian Phone Validation** | In `/request-quote`, enter an invalid phone number such as `12345` or `5550001122`. | Form blocks submission with error: *"Please enter a valid 10-digit Indian phone number starting with 6-9"*. | **PASS** |
| **TC-03** | **Live Order Tracking** | Navigate to `/track`. Enter Quote ID `RQ-0001` and Phone `9848012345`. | Displays "Warangal Mega Supermarket", quoted total of ₹84,311, and 5-stage timeline with "Delivered" marked active. | **PASS** |
| **TC-04** | **Tracking Non-Existent Quote** | In `/track`, enter `RQ-9999` and `9999999999`. | Clean alert displays: *"No Quotation Found. We couldn't locate a quote matching Reference RQ-9999"*. | **PASS** |
| **TC-05** | **Staff Demo Login** | Visit `/admin/login`. Click the Staff autofill card (`admin` / `admin123`) and submit. | Successfully authenticates, displays toast *"Welcome back, Sales Staff"*, and redirects to `/admin/dashboard`. | **PASS** |
| **TC-06** | **Manager Route Protection** | While logged in as `admin` (Staff), manually attempt to navigate to `/admin/reports` or `/admin/settings`. | Route guard redirects back to `/admin/dashboard` with toast *"Access restricted. Manager privileges required"*. | **PASS** |
| **TC-07** | **Editable Line Items & GST** | Open any quote (e.g., `/admin/quotes/RQ-0020`). Add a second line item with qty 200 and rate ₹195. Change discount to 5%. Click "Save". | Subtotal, discount, 18% GST, and Grand Total update automatically and persist across page refreshes. | **PASS** |
| **TC-08** | **Quotation PDF Generation** | On `/admin/quotes/RQ-0001`, click "Generate Quotation PDF". | Vector PDF file `Redeem_Quotation_RQ-0001.pdf` downloads with Redeem Industry letterhead, GSTIN, table items, and legal terms. | **PASS** |
| **TC-09** | **CSV Data Export** | On `/admin/quotes`, apply search "Warangal" and click "Export CSV". | Browser downloads a formatted `.csv` file containing filtered quotation rows with matching records. | **PASS** |
| **TC-10** | **Dark Mode & Data Reset** | Toggle the sun/moon icon in navbar. Open `/admin/settings` as `manager` and click "Reset All Quotes". | Theme smoothly transitions to dark palette. Quotes list resets to initial 20 seed records. | **PASS** |

---

## Part 4: 12-Slide Viva Presentation Outline & Talking Points

### Slide 1: Title & Introduction
- **Slide Title:** Redeem Quote & Order Management System (RQOMS)
- **Subtitle:** Web-Based Industrial Automation for Biodegradable Packaging
- **Presenter:** Technical Intern
- **Company Context:** Redeem Industry, IDA Rampur, Hanumakonda, Telangana
- **Key Talking Points:** Explain that this project is an internship solution designed to replace paper/WhatsApp quotation processes with a modern digital platform.

### Slide 2: Industry Context & Company Profile
- **Slide Title:** Sustainable Manufacturing in Telangana
- **Key Talking Points:** Highlight Redeem Industry's role in manufacturing CPCB-certified biodegradable films, eliminating single-use plastic waste, and serving supermarkets, dairies, and nurseries across Telangana.

### Slide 3: The Problem Statement
- **Slide Title:** Operational Challenges Before Automation
- **Key Talking Points:** Lack of request tracking, lost customer leads, manual pricing calculations with Excel/calculators, and absence of shop-floor visibility.

### Slide 4: Proposed Solution Architecture
- **Slide Title:** Proposed RQOMS Platform
- **Key Talking Points:** Dual-sided architecture: A public customer-facing catalog and tracking portal, combined with an administrative portal for staff and managers.

### Slide 5: Core Tech Stack & Justification
- **Slide Title:** Technical Stack
- **Key Talking Points:** React 18 for responsive UI, Vite for rapid builds, Tailwind CSS for eco-theming, Zustand for persistent reactive state, and jsPDF for zero-latency client-side quote generation.

### Slide 6: Public Portal Features
- **Slide Title:** Customer Experience & Enquiry Flow
- **Key Talking Points:** Showcase 8 product lines, 10-digit Indian phone validation with Zod, instant quote reference generation (`RQ-XXXX`), and the self-service tracking stepper.

### Slide 7: Administrative Dashboard & Analytics
- **Slide Title:** Plant Management Console
- **Key Talking Points:** 6 real-time KPI tiles and Recharts visualizations: Monthly Enquiry Volumes, Category Distribution Pie Chart, and Revenue Trend Line.

### Slide 8: Commercial Pricing Engine & PDF Generator
- **Slide Title:** Automated Quoting & jsPDF Integration
- **Key Talking Points:** Editable item tables, automatic subtotal, discount, and GST (18%) computation. Demonstration of the generated quotation PDF featuring company letterhead and legal terms.

### Slide 9: Shop-Floor Order Progression
- **Slide Title:** Order Lifecycle Management
- **Key Talking Points:** Explain the 5-stage workflow: *New > Quoted > Accepted > In Production > Delivered*. How staff advances status and tracks plant machinery runs.

### Slide 10: Role-Based Access Control (RBAC)
- **Slide Title:** Security & Governance
- **Key Talking Points:** Segregation between Sales Staff (`admin`) and General Manager (`manager`). Demonstrating that only the manager can delete records, change GST rates, and access executive reports.

### Slide 11: Testing & Deployment
- **Slide Title:** Verification & Production Hosting
- **Key Talking Points:** Successful execution of 10 manual test cases and automated Vite production bundling deployed on Vercel with SPA rewrites.

### Slide 12: Conclusion & Future Scope
- **Slide Title:** Summary & Future Roadmap
- **Key Talking Points:** Summarize the operational benefits for Redeem Industry. Outline future roadmap: migration to Node.js/Supabase backend, WhatsApp notification webhooks, and Razorpay online advance payments.

---

## Part 5: 10 Likely Viva Questions & Answers

1. **Q: Why did you choose React 18 and Vite instead of traditional multi-page HTML/PHP?**  
   *A:* React's component-driven architecture allows dynamic, interactive state management—such as live pricing recalculations and instant filtering—without page reloads. Vite provides instantaneous Hot Module Replacement (HMR) during development and generates highly optimized Rollup bundles for production deployment.

2. **Q: How does the application persist quotation records without an active backend server?**  
   *A:* The application uses Zustand with its built-in `persist` middleware. State changes are serialized into JSON and stored in the browser's `localStorage` under the key `rqoms_redeem_storage`. When the application reloads, it rehydrates the state seamlessly.

3. **Q: How is client-side form validation handled?**  
   *A:* We use React Hook Form paired with Zod schemas. Zod enforces type safety and custom regex patterns, specifically validating 10-digit Indian mobile numbers (`/^[6-9]\d{9}$/`), ensuring incomplete or malformed inquiries are blocked before reaching the state.

4. **Q: How does the Quotation PDF generation work?**  
   *A:* We implemented `jsPDF` along with the `jspdf-autotable` plugin. When staff clicks "Generate Quotation PDF", a vector document is generated entirely in browser memory. It programmatically draws the Redeem Industry green letterhead banner, customer details, a structured pricing table, GST totals, and legal terms, triggering an immediate download.

5. **Q: Explain the role-based access control (RBAC) implementation.**  
   *A:* A `ProtectedRoute` wrapper inspects the `currentUser` object stored in Zustand. If no user is logged in, it redirects to `/admin/login`. If a route specifies `requireManager={true}` (such as Reports or Settings), staff users are blocked with an error toast and redirected to the dashboard.

6. **Q: What is the purpose of `vercel.json` in your project root?**  
   *A:* In Single Page Applications (SPAs) utilizing React Router, navigating to deep URLs like `/track` or `/admin/quotes` works through client-side routing. However, refreshing the browser causes the server to request those physical paths. The `vercel.json` file configures an SPA rewrite rule (`/(.*) -> /index.html`), instructing Vercel to serve `index.html` for all requests so React Router handles the route.

7. **Q: How does the Track Quote feature protect customer privacy if no customer login is required?**  
   *A:* The tracking system requires two matching factors: the unique Quote Reference ID (`RQ-XXXX`) and the customer's registered 10-digit mobile number. Both must match an existing record for the quotation status and details to be revealed.

8. **Q: How are customer accounts organized in the Customers page?**  
   *A:* Rather than maintaining a separate customer database, customer profiles are aggregated on-the-fly from historical quotes using their unique phone number. The algorithm tallies order frequency, flags repeat buyers, and calculates lifetime revenue.

9. **Q: What are the key environmental certifications associated with Redeem Industry's products?**  
   *A:* The products are compliant with CPCB (Central Pollution Control Board) standards and ISO 17088 specifications for compostable plastics. They break down in municipal composting conditions within 180 days into non-toxic biomass, water, and CO2.

10. **Q: If this system is deployed for real-world operations, what would be the first technical upgrade?**  
    *A:* Connecting the Zustand store to a relational cloud database (such as Supabase PostgreSQL or MongoDB via Node.js/Express) to enable multi-device data synchronization across different sales representatives, alongside integrating the WhatsApp Business API for automated customer notifications.
