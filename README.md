# Charity Management System

A user interface for a charity management system, built with Next.js. It covers users, donations, recurring donations, financial transactions and reports.

> **Why is the app in Persian?** This system is intended for use by charities in Iran, so the whole interface is written in Persian (Farsi) with a right-to-left (RTL) layout, and amounts are shown in Toman and dates in the Persian (Solar Hijri) calendar.

> **Note:** All data is currently sample (hard-coded) data. The app is not yet connected to a backend or database.

## Pages

| Route | Page | Features |
| --- | --- | --- |
| `/` | Dashboard | Stat cards, monthly donations and donor trend charts, latest donations |
| `/users` | Users | Search (name, email, phone), role and status filters |
| `/donations` | Donations | Search, status and type filters, counts by status |
| `/donations/periodic` | Recurring donations | Search, status and period filters, monthly income calculation |
| `/transactions` | Transactions | Search, type, status and payment method filters, income and expense totals |
| `/reports` | Reports | Financial charts, top donors, report list with search and filters |
| `/profile` | User profile | View and edit personal details, user stats and recent activity |
| `/settings` | Settings | General charity information |

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) and React 18
- TypeScript
- Tailwind CSS 4
- [shadcn/ui](https://ui.shadcn.com/) components (built on Radix UI)
- [Recharts](https://recharts.org/) for charts
- [lucide-react](https://lucide.dev/) for icons

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (comes with Node.js)

## Getting started

Install dependencies (first time only):

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

Build and run the production version:

```bash
npm run build
npm start
```

## Project structure

```
app/                  Pages (each folder is a route)
  layout.tsx          Root layout (Persian language, RTL)
  page.tsx            Dashboard
  users/              Users
  donations/          Donations and recurring donations
  transactions/       Transactions
  reports/            Reports
  profile/            User profile
  settings/           Settings
components/
  sidebar.tsx         Side navigation
  ui/                 shadcn/ui components
lib/utils.ts          Helper functions
public/               Images
scripts/              SQL script for the database
```

## Database

[`scripts/01-create-charity-schema.sql`](scripts/01-create-charity-schema.sql) creates the initial PostgreSQL tables (`users`, `donations`, `transactions`, `campaigns`) and inserts some sample data:

```bash
psql -d <database-name> -f scripts/01-create-charity-schema.sql
```

This script is not yet used by the UI.

## Roadmap

- Connect the pages to a backend and database instead of sample data
- Make the action buttons work (create, edit, delete, save, Excel export, etc.)
- User authentication and login
- Upgrade Next.js to the latest patched 14.2.x release
