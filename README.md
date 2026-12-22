<div align="center">

# Activity Tracker

**A full-stack, installable daily and weekly routine tracker with a to-do board, progress dashboard and month-at-a-glance history.**

![Next.js](https://img.shields.io/badge/Next.js-15.3-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3FCF8E?logo=supabase&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?logo=pwa&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-3%20Themes-1572B6?logo=css3&logoColor=white)

### [View Live Application](https://habit-tracker-riyaz.vercel.app/tracker)

<img src="00_UT/01_Activity_Tracker_Black_Theme.png" width="90%" alt="Activity Tracker in the black theme" />

</div>

---

## Table of Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Key Features](#key-features)
- [Progressive Web App](#progressive-web-app)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Frontend Architecture](#frontend-architecture)
- [Backend Architecture](#backend-architecture)
- [Database](#database)
- [Viewing Data in Supabase](#viewing-data-in-supabase)
- [Data Access Reference](#data-access-reference)
- [Security](#security)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Error Handling and Validation](#error-handling-and-validation)
- [Performance](#performance)
- [Deployment](#deployment)
- [Code Quality](#code-quality)

## Overview

Activity Tracker turns a structured day into a checklist. Recurring **daily activities** are ordered by scheduled time, and **weekly activities** appear only on their assigned weekdays. Each completion is saved to Supabase and reflected in the Dashboard and Month View.

The application also provides a categorised to-do list, a setup screen for managing activities, JSON backup and restore, three visual themes, and installable PWA support. A default routine covering prayer, health, learning, programming, work and family time is loaded when the activity list is empty.

## Screenshots

### Themes

| Black | White | Purple |
|:---:|:---:|:---:|
| <img src="00_UT/01_Activity_Tracker_Black_Theme.png" alt="Black theme" /> | <img src="00_UT/01_Activity_Tracker_White_Theme.png" alt="White theme" /> | <img src="00_UT/01_Activity_Tracker_Purple_Theme.png" alt="Purple theme" /> |

### Tracking and Tasks

| Task Marking | To-Do List |
|:---:|:---:|
| <img src="00_UT/02_Activity_Tracker_Task_Marking.png" alt="Marking activities as completed" /> | <img src="00_UT/03_To_Do_List.png" alt="To-do list" /> |

### Progress and History

<p align="center">
  <img src="00_UT/04_Dashboard_Page_Review.png" width="90%" alt="Dashboard" />
</p>
<p align="center">
  <img src="00_UT/05_Month_View.png" width="90%" alt="Month view" />
</p>

### Activity Setup

| Daily Activities | Weekly Activities |
|:---:|:---:|
| <img src="00_UT/05_Setup_Page_Daily_Task.png" alt="Setup page: daily activities" /> | <img src="00_UT/05_Setup_Page_Weekly_Task.png" alt="Setup page: weekly activities" /> |

### Installable App

| Installation | Tracker | To-Do |
|:---:|:---:|:---:|
| <img src="00_UT/06_PWA_Installation.png" alt="PWA installation prompt" /> | <img src="00_UT/07_PWA_Tracker.png" alt="Installed app: Tracker" /> | <img src="00_UT/07_PWA_ToDo.png" alt="Installed app: To-Do" /> |

### Backup and Restore

| Export | Import |
|:---:|:---:|
| <img src="00_UT/08_Export_Data.png" alt="Exporting data" /> | <img src="00_UT/09_Import_Data.png" alt="Importing data" /> |

## Key Features

| Page | Route | Capabilities |
|---|---|---|
| Tracker | `/tracker` | Date navigation, one-tap completion, daily and weekly counters |
| To-Do | `/todo` | Search, important and planned tasks, due dates, five categories |
| Dashboard | `/dashboard` | Date history, completion percentage, Done/Missed detail |
| Month View | `/month-view` | Colour-coded grid of every activity across a month |
| Setup | `/setup` | Add, edit and remove activities; set category, time and weekdays |

The root route `/` redirects to `/tracker`. Sign-in is required. **Export**, **Import**, **Sign out** and the theme switcher are in the header.

### Daily and Weekly Tracking
`tracker/page.jsx` loads activities, history and metadata in parallel. It filters weekly activities by the selected date's weekday and sorts daily activities by time. Ticking an item updates the screen immediately, then saves it to Supabase.

### Dashboard
`dashboard/page.jsx` lists every date with recorded history, newest first. It selects today if recorded, otherwise the latest date.

```
completion % = round((daily done + scheduled weekly done) / (daily total + scheduled weekly total) × 100)
```

Statistics are calculated against the current activity configuration.

### Month View
`month-view/page.jsx` renders one table for daily and one for weekly activities, with a sticky name column.

| Cell | Meaning |
|---|---|
| Green | Completed |
| Red | Not completed on a date that has history |
| Grey | No history for the date |
| Transparent | Weekly activity not scheduled that day |

### Activity Setup
Daily activities have a name, category and optional time. Weekly activities have a name, category and weekdays. Edits are made in a modal, and removal requires confirmation. Removing an activity leaves its recorded history in the database.

Categories: Salah, Health, Islamic Learning, Programming, Learning, Work, Aptitude, English / Interview, Family & Social, Life Skills, Personal, Reflection / Night, Other / Custom. Weekly category badges are resolved from the built-in routine definitions; other weekly activities display as Other / Custom.

### To-Do List
A sidebar offers Search, Tasks, Important, Planned and the categories Learning, Notes, Doubt, Work and Personal, with counts of unfinished tasks. Tasks can be starred, given a due date, completed (shown in a collapsible section) or deleted.

### Backup and Restore
**Export** downloads `tracker-backup-YYYY-MM-DD.json` containing activities, metadata and history. **Import** asks for confirmation, replaces those three datasets and reloads the page. To-do items are not part of the backup. A backup exported from the earlier MongoDB version can be imported here.

## Progressive Web App

The application can be installed on phones, tablets and desktops and launches in its own window.

| Part | File | Purpose |
|---|---|---|
| Manifest | `src/app/manifest.js` | Name, colours, icons and shortcuts; starts at `/tracker` |
| Service worker | `public/sw.js` | Offline fallback and static asset caching |
| Offline page | `public/offline.html` | Shown when a page is opened without a connection |
| Install prompt | `src/components/PWARegister.jsx` | Registers the worker and shows a dismissible install card |
| Icons | `public/icons/*`, `public/favicon.ico` | Standard, maskable and Apple touch icons |
| Metadata | `src/app/layout.jsx` | Theme colour, Apple web-app settings and icon links |

**Caching strategy**

| Request | Strategy |
|---|---|
| Page navigations | Network first, then cached copy, then offline page |
| `/_next/static/*` and `/icons/*` | Cache first |
| Supabase requests | Not cached; data is always live |

The install card uses the browser's native prompt on Chrome, Edge and Android. On iPhone and iPad Safari it shows the *Share → Add to Home Screen* steps. Dismissing it is remembered in `localStorage`. The service worker registers in production builds only, and installation requires HTTPS (or `localhost`). Shortcuts to **To-Do**, **Dashboard** and **Month View** are offered from the installed app icon. To publish a new worker version, change `VERSION` in `public/sw.js`.

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15.3.3 (App Router) |
| UI | React 19 |
| Styling | Plain CSS with custom properties |
| Database | Supabase (PostgreSQL, `jsonb`) |
| Authentication | Supabase Auth, email and password |
| Client | `@supabase/supabase-js` 2.x |
| Live sync | Supabase Realtime |
| PWA | Web App Manifest, Service Worker |

## System Architecture

```mermaid
flowchart LR
    U[Browser / Installed PWA] --> G[AuthGate]
    G --> P[React client pages]
    P --> S[lib/store.js]
    S --> A[Supabase Auth]
    S --> D[(public.user_data)]
    D -->|Realtime| P
```

The browser talks to Supabase directly. There are no API routes; Row Level Security limits each user to their own rows.

| Decision | Effect |
|---|---|
| One row per user and key | Simple schema matching the app's data shapes |
| `apiFetch()` adapter | Pages call familiar paths that map to Supabase queries |
| Queued writes | Quick clicks in one tab do not overwrite each other |
| `device` column | Changes from other devices trigger a refresh |

## Frontend Architecture

| Module | Responsibility |
|---|---|
| `app/layout.jsx` | Root layout, styles, PWA metadata, application shell |
| `components/AppShell.jsx` | Header, themes, export, import, sign out |
| `components/AuthGate.jsx` | Sign in and account creation |
| `components/Navbar.jsx` | Navigation |
| `components/CategoryPill.jsx` | Category badge |
| `components/PWARegister.jsx` | Service worker and install prompt |
| `lib/activityConfig.js` | Categories and default routine |

State is managed with `useState` and `useEffect`. Dark is the default theme, and the button cycles Dark, Light and Purple.

## Backend Architecture

| Module | Responsibility |
|---|---|
| `lib/supabase.js` | Creates the Supabase client |
| `lib/store.js` | Reads and upserts rows in `user_data` |
| `lib/useRemoteVersion.js` | Listens for changes from other devices |

- The default routine is saved when a user has no activities.
- A backup restore writes its three rows in one upsert, so all are saved or none.
- A whole key is saved at a time. Simultaneous saves from two devices can overwrite each other.

## Database

All data lives in `public.user_data`, with primary key `(user_id, key)`. For a new Supabase project, run `supabase/schema.sql` once in the SQL Editor.

| Column | Type | Purpose |
|---|---|---|
| `user_id` | `uuid` | Owner, from `auth.users` |
| `key` | `text` | Which dataset the row holds |
| `value` | `jsonb` | The data |
| `device` | `text` | Device that last saved it |
| `updated_at` | `timestamptz` | Last save time |

| `key` | Shape of `value` |
|---|---|
| `activities` | `{ "daily": ["Fajr Salah"], "weekly": [{ "name": "Review", "days": ["Sun"] }] }` |
| `activity_meta` | `{ "Fajr Salah": { "category": "Salah", "time": "05:30" } }` |
| `activity_history` | `{ "2026-12-22": { "daily": { "Fajr Salah": true }, "weekly": {} } }` |
| `personal-tracker-todos` | `[{ "id": 1, "task": "...", "category": "Work", "completed": false, "createdAt": "...", "important": true, "due": "" }]` |

## Viewing Data in Supabase

The Table Editor shows `public.user_data` as one row per dataset, with the details inside `value`. To see one row per task or completion, create the views below.

1. Open your project in the Supabase dashboard and go to **SQL Editor**.
2. Start a new query, paste the whole of `supabase/views.sql` (also shown below) and click **Run**. A "Success" message with no rows is expected.
3. Open **Table Editor**.
4. In the schema dropdown (it shows `public`), choose **reports**.
5. Open a view. Refresh it to see the latest changes.

| View | One row per |
|---|---|
| `reports.todos` | To-do task |
| `reports.activity_history` | Activity, type and date |
| `reports.activities` | Daily or weekly activity |
| `reports.activity_meta` | Activity category and time |

The views are read-only: edit data in the app. They show every account's data to anyone with dashboard access. Keep `reports` out of the API's exposed schemas.

<details>
<summary><b>supabase/views.sql</b></summary>

```sql
-- Readable tables for the Supabase Table Editor. Safe to run again.
-- The "reports" schema is not exposed to the app's API, so only you can see these.
create schema if not exists reports;
revoke all on schema reports from public, anon, authenticated;

create or replace view reports.todos as
select u.email,
       (t->>'id')::bigint as id,
       t->>'task' as task,
       t->>'category' as category,
       coalesce((t->>'completed')::boolean, false) as completed,
       coalesce((t->>'important')::boolean, false) as important,
       nullif(t->>'due', '')::date as due,
       (t->>'createdAt')::timestamptz as created_at
from public.user_data d
join auth.users u on u.id = d.user_id
cross join lateral jsonb_array_elements(d.value) as t
where d.key = 'personal-tracker-todos';

create or replace view reports.activity_history as
select u.email,
       day.key::date as date,
       kind.type,
       item.key as activity,
       item.value::boolean as done
from public.user_data d
join auth.users u on u.id = d.user_id
cross join lateral jsonb_each(d.value) as day
cross join lateral (values ('daily'), ('weekly')) as kind(type)
cross join lateral jsonb_each_text(coalesce(day.value->kind.type, '{}'::jsonb)) as item
where d.key = 'activity_history';

create or replace view reports.activities as
select u.email, 'daily' as type, a.name as activity, null::text as days, a.position
from public.user_data d
join auth.users u on u.id = d.user_id
cross join lateral jsonb_array_elements_text(coalesce(d.value->'daily', '[]'::jsonb))
  with ordinality as a(name, position)
where d.key = 'activities'
union all
select u.email, 'weekly', w.item->>'name',
       (select string_agg(x, ', ') from jsonb_array_elements_text(coalesce(w.item->'days', '[]'::jsonb)) as x),
       w.position
from public.user_data d
join auth.users u on u.id = d.user_id
cross join lateral jsonb_array_elements(coalesce(d.value->'weekly', '[]'::jsonb))
  with ordinality as w(item, position)
where d.key = 'activities';

create or replace view reports.activity_meta as
select u.email,
       m.key as activity,
       m.value->>'category' as category,
       m.value->>'time' as time
from public.user_data d
join auth.users u on u.id = d.user_id
cross join lateral jsonb_each(d.value) as m
where d.key = 'activity_meta';
```

</details>

Example queries for the SQL Editor:

```sql
select email, task, category, due from reports.todos where not completed;

select date, count(*) filter (where done) as completed
from reports.activity_history
where email = 'you@example.com'
group by date
order by date desc;
```

## Data Access Reference

`apiFetch()` in `lib/store.js` keeps these paths. They are internal function calls, not HTTP endpoints.

| Method | Path | Row key |
|---|---|---|
| GET, POST | `/api/activities` | `activities` |
| GET, POST | `/api/activities/meta` | `activity_meta` |
| GET, POST | `/api/history` | `activity_history` |
| GET, POST | `/api/todos` | `personal-tracker-todos` |
| PATCH, DELETE | `/api/todos/:id` | `personal-tracker-todos` |
| GET, POST | `/api/backup` | Activities, metadata and history |

## Security

| Area | Implementation |
|---|---|
| Authentication | Supabase Auth with email and password |
| Authorization | Row Level Security: users access only their own rows |
| Keys | Only the publishable key is used. Never put a secret or `service_role` key in a `VITE_` variable |
| Output | React escapes user-entered text |

Anyone who can open the app can create an account. To stop this, turn off new sign-ups in Supabase's Authentication settings.

## Project Structure

```text
daily-tracker/
├── public/                  # Icons, offline page, service worker
├── src/
│   ├── app/                 # tracker, todo, dashboard, month-view, setup
│   ├── components/          # AppShell, AuthGate, Navbar and others
│   └── lib/                 # supabase.js, store.js, activityConfig.js
├── supabase/
│   ├── schema.sql           # Table, policy and realtime
│   └── views.sql            # Readable views for Table Editor
├── .env.example
├── next.config.mjs
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 22.12 or later
- npm
- A Supabase project

### Set up Supabase
1. Run `supabase/schema.sql` in the SQL Editor (skip if the table already exists).
2. Under **Authentication**, make sure the Email provider is enabled.
3. Copy the Project URL and publishable key from the project's **Connect** dialog or API Keys settings.

### Environment Variables

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
|---|---|
| `VITE_SUPABASE_URL` | Project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Publishable key |

The values are built into the app, so rebuild after changing them.

### Run

```bash
npm i
npm run build
npm start
```

Open `http://localhost:3000` and sign in or create an account. Use `npm run dev` for development.

## Error Handling and Validation

- A failed load or save shows an alert with the reason.
- Missing environment variables show a setup message.
- Empty task and activity names are ignored.
- An invalid import file shows "Invalid backup file".
- Opening a page without a connection shows the offline page.

## Performance

- Related data is requested in parallel with `Promise.all`.
- One Supabase client is reused.
- Static assets are cached by the service worker.
- The screen updates before each save completes.
- History is one `jsonb` value, which is rewritten on each save and grows over time.

## Deployment

A hosted deployment such as [Vercel](https://habit-tracker-riyaz.vercel.app/tracker) needs both variables set **before** the build.

1. Import the repository into your hosting platform.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
3. Deploy over HTTPS so the app can be installed.
4. In Supabase, under Authentication URL settings, set the Site URL to your deployed address.

To move MongoDB data, use **Export** in the old version and **Import** in this one. Import replaces activities and history. To-dos are not included.

## Code Quality

The `npm run lint` script uses the Next.js linter.
