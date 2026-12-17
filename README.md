# Charity Management System

A user interface for a charity management system, built with Next.js. It covers users, donations, recurring donations, financial transactions and reports.

> **Why is the app in Persian?** This system is intended for use by charities in Iran, so the whole interface is written in Persian (Farsi) with a right-to-left (RTL) layout, and amounts are shown in Toman and dates in the Persian (Solar Hijri) calendar.

> **Note:** The app is not yet connected to a backend or database. It starts with sample data, and every change you make (adding, editing, deleting) is saved in your browser's local storage. You can restore the sample data from the Settings page.

## Pages

| Route | Page | Features |
| --- | --- | --- |
| `/login` | Login | Sign in with the admin account |
| `/` | Dashboard | Stat cards, charts, latest donations with details |
| `/users` | Users | Add, edit and delete users; search, role and status filters |
| `/donations` | Donations | Record, view and edit donations; search, status and type filters |
| `/donations/periodic` | Recurring donations | Set up, view, pause and resume recurring donations; monthly income |
| `/transactions` | Transactions | Record and view transactions, Excel export; search and filters |
| `/reports` | Reports | Financial charts, top donors, report list; view and download reports |
| `/profile` | User profile | Edit and save personal details (with national ID validation) |
| `/settings` | Settings | Edit charity information, restore sample data |

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) and React 18
- TypeScript
- Tailwind CSS 4
- [shadcn/ui](https://ui.shadcn.com/) components (built on Radix UI)
- [Recharts](https://recharts.org/) for charts
- [lucide-react](https://lucide.dev/) for icons
- [Sonner](https://sonner.emilkowal.ski/) for notifications

## Prerequisites

- [Node.js](https://nodejs.org/) 20.9 or later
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

Then open [http://localhost:3000](http://localhost:3000) in your browser and sign in. In development, the admin email and password from [`.env.example`](.env.example) work without any setup.

Build and run the production version:

```bash
npm run build
npm start
```

The production version needs the environment variables below.

## Authentication

Every page requires signing in. There is one admin account, set with environment variables:

| Variable | Description |
| --- | --- |
| `ADMIN_EMAIL` | Admin email used to sign in |
| `ADMIN_PASSWORD` | Admin password |
| `ADMIN_NAME` | Name shown in the sidebar (optional) |
| `AUTH_SECRET` | Secret used to sign the session cookie, at least 32 random characters |

Copy `.env.example` to `.env.local` and set your own values. Never commit `.env.local`. To generate a secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

How it works:

- `POST /api/auth/login` checks the email and password and sets a signed, `httpOnly` session cookie that lasts 8 hours.
- [`proxy.ts`](proxy.ts) (the Next.js 16 name for middleware) checks the cookie on every request and sends signed-out users to `/login`.
- After 5 wrong passwords from the same IP, login is blocked for 15 minutes.
- The **Logout** button at the bottom of the sidebar ends the session.

## Data and export

- All data lives in one shared store ([`lib/data-store.tsx`](lib/data-store.tsx)) and is saved in the browser's `localStorage`. It is not shared between browsers or users.
- **Excel export** on the Transactions and Reports pages downloads a `.csv` file (UTF-8 with BOM, so Persian text opens correctly in Excel).

## Project structure

```
app/                  Pages (each folder is a route)
  layout.tsx          Root layout (Persian language, RTL, notifications)
  page.tsx            Dashboard
  login/              Login page
  api/auth/           Login, logout and current-user API routes
  users/              Users
  donations/          Donations and recurring donations
  transactions/       Transactions
  reports/            Reports
  profile/            User profile
  settings/           Settings
components/
  sidebar.tsx         Side navigation, signed-in user and logout
  forms/              Add/edit dialogs for users, donations, recurring donations and transactions
  ui/                 shadcn/ui components
lib/
  data-store.tsx      Shared data store saved in localStorage
  sample-data.ts      Starting sample data
  types.ts            Data types
  auth/               Session cookie and login settings
  persian-date.ts     Persian (Solar Hijri) date helpers
  validation.ts       Form validation (email, mobile, national ID, amounts)
  export.ts           CSV/Excel export
proxy.ts              Sends signed-out users to the login page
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

- Connect the pages to a backend and database instead of `localStorage`
- User accounts stored in the database (with hashed passwords) instead of a single admin from environment variables
- Upgrade to React 19 (React 18 support is deprecated in Next.js 16)
