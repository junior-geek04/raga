# B2B Healthcare SaaS Frontend

A React + TypeScript frontend assignment implementation for a healthcare operations platform.

## Features

- Firebase Authentication (email/password login, validation, auth error handling, session persistence)
- Protected app shell with routes:
  - `/login`
  - `/dashboard`
  - `/analytics`
  - `/patients`
- Analytics module with charts built using Recharts
- Patient Details module with:
  - Grid view
  - List view
  - Toggle switch between views
- Service Worker setup with browser notifications
- Zustand state management for auth and patient view mode
- Responsive UI with reusable components and scalable folder structure

## Tech Stack

- React
- TypeScript
- Vite
- Zustand
- Firebase Authentication
- React Router
- Recharts

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from example and add your Firebase project values:

```bash
cp .env.example .env
```

3. Run development server:

```bash
npm run dev
```

## Firebase Notes

- Enable **Email/Password** sign-in in Firebase Console.
- Create at least one test user in Authentication.
- Use that credential on the login page.

## Demo Login Credentials

- Email: `demo@careops.com`
- Password: `Demo@1234`

## Notification Use Case

On `Patient Details` page, click `Trigger Reminder` to show a care alert notification via service worker.

## Build

```bash
npm run build
```

## Suggested Deployment

Deploy on Vercel or Netlify and include:

- GitHub repository link
- Live application link

