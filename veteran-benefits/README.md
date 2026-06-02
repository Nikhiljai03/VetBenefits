# ⚔️ VetBenefits India — Veteran Benefits Eligibility Checker

Full-stack web application for Indian Ex-Servicemen (ESM) to check all government welfare scheme eligibility in seconds.

---

## 🗂️ Project Structure

```
veteran-benefits/
├── backend/
│   ├── server.js          ← Express API + Eligibility Engine
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── index.css      ← Complete design system
│   │   ├── api/
│   │   │   └── client.js  ← All API calls
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── SchemeCard.js
│   │   └── pages/
│   │       ├── HomePage.js
│   │       ├── CheckerPage.js
│   │       ├── ResultsPage.js
│   │       ├── SchemesPage.js
│   │       └── StatsPage.js
│   └── package.json
├── database/
│   ├── schema.sql         ← Full DB schema (6 tables)
│   └── seed.sql           ← All 39 schemes + documents
└── package.json           ← Root scripts
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm v9+

### Step 1 — Install dependencies

```bash
cd veteran-benefits
npm run install:all
```

Or manually:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### Step 2 — Start the backend API

```bash
cd backend
npm start
# API runs on http://localhost:3001
# Database auto-created and seeded on first run
```

### Step 3 — Start the frontend (new terminal)

```bash
cd frontend
npm start
# Opens http://localhost:3000
```

### Step 4 — Open the app

Visit **http://localhost:3000**

---

## 🔌 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check + scheme count |
| GET | `/api/schemes` | All 39 active schemes |
| GET | `/api/schemes?category=Pension` | Filter by category |
| GET | `/api/schemes/:id` | Single scheme + documents |
| POST | `/api/check` | **Main endpoint** — submit profile, get eligible schemes |
| GET | `/api/results/:sessionId` | Retrieve past results |
| GET | `/api/stats` | Analytics + recent checks |
| GET | `/api/categories` | All scheme categories |

### POST /api/check — Request Body

```json
{
  "branch": "army",
  "rankCat": "jco",
  "serviceYears": "gt20",
  "discharge": "honorable",
  "award": "none",
  "pensionStatus": "pensioner",
  "disabilityStatus": "none",
  "disabilityPct": "0",
  "isKia": false,
  "isWw2": false,
  "isTrainingDisabled": false,
  "needsAttendant": false,
  "ageRange": "50to60",
  "housingNeed": true,
  "employmentSeeking": false,
  "hasSpouse": true,
  "hasChildren": true,
  "hasDisabledChild": false,
  "isWidow": false
}
```

### Response

```json
{
  "success": true,
  "sessionId": "uuid-here",
  "summary": {
    "total": 22,
    "byCategory": {
      "Pension": 4,
      "Healthcare": 1,
      "Financial": 5,
      "Education": 3,
      ...
    }
  },
  "data": [ /* array of scheme objects with documents */ ]
}
```

---

## 🗄️ Database Schema

The SQLite database (`veteran_benefits.db`) is auto-created in the backend folder.

| Table | Purpose |
|-------|---------|
| `schemes` | 39 government welfare schemes master data |
| `eligibility_rules` | Rule definitions per scheme |
| `required_documents` | Documents needed per scheme |
| `veteran_profiles` | Every submitted profile (session-based) |
| `eligibility_results` | Cached matching results |
| `analytics` | Usage events for statistics |

---

## 📋 Schemes Covered (39 total)

| Category | Schemes |
|----------|---------|
| Pension | Service Pension, OROP-3, Disability Pension, War Injury, Invalid Pension, LFP, Gallantry Pension, WWII Pension, OFP, SFP, CAA |
| Healthcare | ECHS |
| Education | PMSS, KSB Medical/Dental Seats, KSB Education Grant |
| Employment | Group C/D Reservation, DGR Resettlement, Disabled Sub-Quota (4.5%), SWAYAM/Coursera |
| Housing | AWHO (Army), NWHO/AFNHB (Navy/Air Force), KSB House Repair |
| Financial | AGIF, KSB Monthly Assistance, Funeral Grant, Marriage Grant, Disease Grant, Vocational Training, Mobility Equipment, Disabled Children Grant, Medical Grant, Regimental Funds |
| Concessions | CSD, Sainik Rest Houses, Rail Travel |
| Taxation | Income Tax Exemptions (Sec 10(14/18/19)) |
| Administration | SPARSH Portal |
| Welfare | Veer Nari State Packages |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, CSS3 (custom design system) |
| Backend | Node.js, Express 4 |
| Database | SQLite (via better-sqlite3) |
| API | REST JSON |
| Fonts | Syne + Source Serif 4 + JetBrains Mono |

---

## 📊 Data Sources

- DESW (Department of Ex-Servicemen Welfare)
- PCDA (Principal Controller of Defence Accounts) Circular 677
- KSB (Kendriya Sainik Board) Notifications
- DGR (Directorate General of Resettlement)
- SPARSH Portal — MoD/PCDA Directive 2022
- OROP-3 Revision w.e.f. 01.07.2024
- KSB Grant Doubling w.e.f. November 2025

---

## 📞 Contact / Help

For application assistance, contact your nearest:
- **Zila Sainik Board (ZSB)** — district level
- **Rajya Sainik Board** — state level
- **KSB Secretariat** — New Delhi: ksb.gov.in
- **SPARSH Portal** — sparsh.defencepension.gov.in
- **DGR** — dgrindia.gov.in
