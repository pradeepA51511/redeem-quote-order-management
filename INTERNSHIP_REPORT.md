# Comprehensive Technical Internship Report

## Project Title
**Redeem Quote & Order Management System (RQOMS)**

**Proposed and Developed for:** Redeem Industry (Plot No. 186, IDA Rampur, Hanumakonda, Telangana 506003)  
**Developed by:** Technical Intern  
**Academic Year:** 2026  

---

## 1. Abstract
The packaging industry in India is undergoing a monumental transition as environmental regulations mandate the phase-out of conventional single-use plastic films. Redeem Industry, based in Hanumakonda, Telangana, is a leading regional pioneer manufacturing 100% biodegradable and compostable packaging products (CPCB/ISO 17088 certified). Despite advanced manufacturing equipment, the company’s customer inquiry, quoting, and order management processes relied heavily on unorganized static contact inquiries, phone calls, and manual spreadsheets. 

This internship project presents the **Redeem Quote & Order Management System (RQOMS)**—a modern web-based enterprise application built using React 18, Vite, Tailwind CSS, Zustand, and Recharts. The platform allows potential retail and industrial buyers to explore technical specifications for 8 product lines, submit detailed custom quote requests, and track order progression in real-time. Simultaneously, it equips factory sales staff and the general manager with an administrative console to calculate line-item pricing, generate automated GST-compliant commercial quotation PDFs, supervise shop-floor production stages, and export managerial analytics.

---

## 2. Problem Statement
Before RQOMS, Redeem Industry faced multiple operational bottlenecks:
1. **Inquiry Loss & Delayed Follow-ups:** Prospective clients submitting inquiries via generic contact forms lacked immediate confirmation, unique tracking IDs, and visibility into when their quote would be reviewed.
2. **Manual & Error-Prone Cost Estimation:** Sales staff manually calculated raw material rates, GST (18%), and volume discounts using calculators or disconnected spreadsheets, leading to pricing discrepancies.
3. **No Shop-Floor Production Transparency:** Customers frequently called the sales desk to inquire about their order status (Extrusion, Printing, Slitting, Dispatch). Staff had no single dashboard to view which orders were awaiting materials or in production.
4. **Lack of Executive Analytics:** Management lacked real-time visibility into high-demand product categories, conversion ratios, and monthly revenue trends.

---

## 3. Objectives of the Proposed System
- **Digitize the Quotation Pipeline:** Enable buyers to submit structured requests (size, quantity in kg/pieces, custom flexo printing notes, required delivery date) and receive an instant reference tracking ID (e.g., `RQ-0001`).
- **Real-Time Client Tracking:** Allow customers to check the progress of their quotation and order through a 5-stage visual timeline without requiring a customer login.
- **Automated Pricing & PDF Generator:** Provide plant staff with an editable quotation table that automatically computes subtotals, configurable discounts, 18% GST, and grand totals, with one-click formal PDF quotation generation.
- **Role-Based Access Control (RBAC):** Restrict sensitive administrative actions (deletion of records, GST modification, reports export, and system configuration) strictly to the General Manager role, while allowing sales staff to process quotes.
- **Analytics & Reporting:** Render interactive Recharts visualizations (Monthly Quote Volumes, Product Distribution, Revenue Invoiced) with CSV data export.

---

## 4. Existing System vs. Proposed System

| Feature | Existing Manual System | Proposed RQOMS Platform |
| :--- | :--- | :--- |
| **Customer Enquiries** | Basic static email form | Structured form with Indian phone validation & auto-generated ID |
| **Customer Visibility** | Zero tracking; required phone calls | Self-service tracking portal with 5-stage visual timeline |
| **Commercial Quoting** | Handwritten or basic spreadsheet estimates | Dynamic line-item pricing engine with auto subtotal, discount & GST |
| **Quotation Documents** | Time-consuming manual Word/Excel typing | One-click branded vector PDF quotation with company letterhead |
| **Order Progress Tracking** | Verbal communication between sales and plant | Status workflow (*New > Quoted > Accepted > In Production > Delivered*) |
| **Managerial Oversight** | Disconnected data with delayed monthly reviews | Real-time analytics dashboard with 6 KPIs and 3 dynamic charts |
| **Data Accessibility** | Dispersed across paper notes and WhatsApp | Centralized reactive store persisted locally in browser storage |

---

## 5. Module Description

### 5.1 Public Portal Modules
1. **Home Module (`/`):** Displays company background, CPCB compostability compliance, interactive impact counters (500K+ monthly bags, 180 days soil breakdown), overview of 8 core product categories, and call-to-actions.
2. **Products Catalogue Module (`/products`):** Interactive category-filtered gallery showing sizing options, load capacity, compostable certifications, and direct quotation links.
3. **Request a Quote Module (`/request-quote`):** Built with React Hook Form and Zod. Collects contact details (with 10-digit Indian mobile regex check), dynamic size dropdowns, volume, unit selection, and custom printing preferences. Displays a confirmation modal with a copyable reference ID upon submission.
4. **Track Quote Module (`/track`):** Allows customers to query their request status by entering their Quote ID and phone number. Displays quoted amount, specification summary, and an intuitive fulfillment timeline.
5. **Contact & Location Module (`/contact`):** Provides company contact numbers, factory shifts, official emails, an interactive Google Maps location shortcut for IDA Rampur, and an inquiry form.

### 5.2 Admin Console Modules
1. **Authentication Module (`/admin/login`):** Role-based session control with pre-configured demo credentials for Sales Staff (`admin`) and General Manager (`manager`).
2. **Dashboard Module (`/admin/dashboard`):** 6 key metrics tiles (Total Quotes, New Pending, In Production, Delivered, Total Revenue, Conversion Ratio) paired with Recharts SVG graphs.
3. **Quotes Management Module (`/admin/quotes`):** Full table with search (ID, name, phone, city), multi-criteria filters (status, product, date), bulk status transitions, and CSV export.
4. **Quotation Detail & Pricing Module (`/admin/quotes/:id`):** Editable line-item table allowing staff to add items, modify rates, apply percentage discounts, and trigger `jsPDF` generation. Includes internal timestamped notes and activity audit history.
5. **Orders Management Module (`/admin/orders`):** Dedicated shop-floor view for accepted and running jobs with production percentage bars and quick status advancement.
6. **Customer Directory Module (`/admin/customers`):** Aggregates quote data into customer accounts showing order frequency, repeat buyer badges, and lifetime revenue.
7. **Reports & Analytics Module (`/admin/reports`):** Manager-only date-range filtering with demand breakdown tables and CSV export.
8. **Settings Module (`/admin/settings`):** Manager-only company details editor, GST rate override, and seed data reset tool.

---

## 6. Technology Stack & Justification

- **React 18:** Component reusability, Virtual DOM performance, and declarative state synchronization.
- **Vite 5:** Near-instant Hot Module Replacement (HMR) and optimized Rollup-based production bundling.
- **Tailwind CSS 3:** Rapid styling with clean, earthy color schemes (`#16a34a` brand green), mobile-first responsive grid system, and native dark mode toggle.
- **Zustand with Persist Middleware:** Lightweight and boilerplateless alternative to Redux. Stores and synchronizes quotes, user sessions, and settings in `localStorage` across page reloads.
- **Recharts:** Highly responsive, SVG-based charting library integrated seamlessly with React component lifecycles.
- **jsPDF + AutoTable:** Enables client-side, zero-latency generation of formal quotation documents with table formatting, headers, footers, and terms.
- **React Hook Form + Zod:** Strict schema-based validation ensuring correct phone formatting and mandatory field compliance before quote insertion.

---

## 7. System Architecture & Data Flow

```
[ Prospective Customer ]            [ Sales Staff / Manager ]
         │                                      │
         ▼                                      ▼
[ Public Pages (React) ]             [ Admin Portal (RBAC) ]
 ├─ Home / Products                   ├─ Dashboard / Analytics
 ├─ Request Quote Form                ├─ Line-Item Pricing Engine
 └─ Track Status Portal               ├─ Order Tracking & Reports
         │                                      │
         └───────────────┬──────────────────────┘
                         │
                         ▼
             [ Zustand State Manager ]
                         │
             ┌───────────┴───────────┐
             ▼                       ▼
      [ Local Storage ]       [ jsPDF Generator ]
   (Persisted JSON Store)     (Commercial Quotations)
```

### Data Flow Overview:
1. **Quote Ingestion:** The buyer completes the request form on `/request-quote`. The validation schema validates inputs and pushes a new Quote object (`RQ-XXXX`) with status `"New"` into the Zustand store.
2. **Staff Review & Pricing:** Staff opens `/admin/quotes/:id`, reviews specifications, adjusts line items or rates, applies discounts, and saves. The quote transitions to `"Quoted"`.
3. **Quotation Output:** Staff clicks "Generate Quotation PDF" to output a formal PDF. The customer checks `/track` to view the updated total and quotation status.
4. **Order Lifecycle:** Once confirmed, staff transitions the quote to `"Accepted"` and `"In Production"`, updating the shop-floor order board on `/admin/orders`.
5. **Completion:** Upon factory dispatch, the status is set to `"Delivered"`, incrementing delivered metrics and customer lifetime spend.

---

## 8. Screen-by-Screen Description

1. **Public Home Page (`/`):** Features an eco-packaging hero section, animated statistics counters, 8 product line cards with image previews, "Why Choose Us" corporate advantages, and a comprehensive footer with Rampur plant details.
2. **Products Gallery (`/products`):** Interactive product showcase with category pills, load capacities, technical feature lists, and direct buttons that redirect to the quote request form with the selected product pre-filled.
3. **Request a Quote Form (`/request-quote`):** Multi-section form dividing customer contact details from packaging technical requirements. Submissions instantly generate a tracking ID card with a copy-to-clipboard button.
4. **Track Order Page (`/track`):** Search card querying quote ID and phone number. Displays a responsive 5-stage progress stepper, current status badge, quoted amount (if ready), and activity log.
5. **Contact Us Page (`/contact`):** Displays factory hours, telephone lines, email contacts, and an interactive location card with a direct Google Maps navigation button for the IDA Rampur facility.
6. **Staff Login Page (`/admin/login`):** Modern split login form with one-click demo credentials cards for Sales Staff and General Manager roles.
7. **Admin Dashboard (`/admin/dashboard`):** Real-time KPI summary bar, 6-month quote volume bar chart, product line pie chart, revenue trajectory line chart, and latest enquiry list.
8. **Quotes List Page (`/admin/quotes`):** Data table with live text search, status filters, date picker, bulk status transition toolbar, pagination controls (10/page), and CSV export.
9. **Quote Detail & Pricing Page (`/admin/quotes/:id`):** Dual-column layout featuring customer information, editable line items, live calculation of subtotals, discount, GST, and grand total, status updater, timestamped internal staff notes, and PDF export.
10. **Orders Board (`/admin/orders`):** Filterable order tiles displaying customer company, product, total value, and production progress bar with quick advancement buttons.
11. **Customer Directory (`/admin/customers`):** Aggregated client profiles highlighting repeat buyers and cumulative business value.
12. **Executive Reports Page (`/admin/reports`):** Manager-only date-range filtered reporting module with product breakdown tables and CSV export.
13. **Settings Page (`/admin/settings`):** Manager-only configuration screen for PDF header info, default GST percentage, quote validity window, and demo seed data reset.

---

## 9. Limitations & Future Scope

### Current Limitations:
- **Client-Side Persistence:** The current system uses browser `localStorage`. Data does not automatically synchronize across different physical computers or mobile devices without exporting.
- **Simulated Authentication:** Authentication is designed for demonstration without backend password hashing or session tokens.
- **Manual Communication:** Notifications are shown in-app rather than sent via automated SMS or WhatsApp APIs.

### Future Scope & Production Roadmap:
- **Backend Architecture:** Migrate state management to a cloud backend such as Node.js + Express with MongoDB, PostgreSQL, or Supabase.
- **Automated Messaging Integration:** Connect Twilio or WhatsApp Business API to dispatch instant WhatsApp alerts when quote status changes.
- **Customer Portal Authentication:** Provide dedicated customer logins allowing corporate clients to view past order history and reorder with one click.
- **Payment Gateway:** Integrate Razorpay or Cashfree to accept online advance payments directly from the tracking page.
