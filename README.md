<div align="center">

# Daily Routine Tracker (Web)

**Habit, routine and task tracker in the browser, installable as a PWA**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white) ![Supabase](https://img.shields.io/badge/Supabase-Auth_%7C_Postgres_%7C_Realtime-3FCF8E?logo=supabase&logoColor=white) ![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?logo=pwa&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?logo=vercel&logoColor=white)

[Open the live app](https://habit-tracker-riyaz.vercel.app/tracker) · [Web](https://habit-tracker-riyaz.vercel.app/tracker) · [Windows](https://github.com/786riyaz/Electron___Projects/releases/tag/Personal_Habit_Tracker_3_SupaBase_FireBase) · [Android](https://github.com/786riyaz/React_Native___Projects/releases/tag/Personal_Habit_Tracker_3_Supabase_FireBase)

</div>

## Highlights

- **One account, three apps:** web, Android and Windows share live data.
- **Conflict-aware sync:** three-way merge with conditional writes.
- **Installable PWA** with service worker and offline fallback page.
- **Secure by design:** Supabase Auth and row-level security.

<table>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/02-tracker-dark.png" alt="Tracker (Dark)" width="100%" /><br/><sub>Tracker (Dark)</sub></td>
<td align="center" valign="top" width="50%"><img src="00_UT/15-app-todo.png" alt="Installed app (Purple)" width="100%" /><br/><sub>Installed app (Purple)</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/05-month-view-light.png" alt="Month View (Light)" width="100%" /><br/><sub>Month View (Light)</sub></td>
<td align="center" valign="top" width="50%"><img src="00_UT/04-dashboard-dark.png" alt="Dashboard" width="100%" /><br/><sub>Dashboard</sub></td>
</tr>
</table>

## Table of Contents

- [Highlights](#highlights)
- [Project Overview](#project-overview)
- [Screenshots](#screenshots)
- [Key Features](#key-features)
- [Progressive Web App](#progressive-web-app)
- [Reminders](#reminders)
- [Password reset](#password-reset)
- [Get App menu](#get-app-menu)
- [Engineering Challenges](#engineering-challenges)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Architectural Decisions](#architectural-decisions)
- [Application Architecture](#application-architecture)
- [Backend and Database](#backend-and-database)
- [Viewing Data in Supabase](#viewing-data-in-supabase)
- [API Reference](#api-reference)
- [Authentication and Security](#authentication-and-security)
- [Third-Party Integrations](#third-party-integrations)
- [Project Structure](#project-structure)
- [Environment and Configuration](#environment-and-configuration)
- [Installation and Local Development](#installation-and-local-development)
- [Deployment](#deployment)
- [Error Handling and Validation](#error-handling-and-validation)
- [Performance](#performance)
- [Implementation Highlights](#implementation-highlights)
- [Testing and Code Quality](#testing-and-code-quality)
- [Troubleshooting](#troubleshooting)
- [Related Applications](#related-applications)
- [Developer](#developer)

## Project Overview

Daily Routine Tracker plans and records a personal routine: timed daily activities, weekday-based weekly activities and a categorised task list. It runs in any modern browser, installs as a Progressive Web App and shares its data with the Android and Windows editions.

| Page | Purpose |
|---|---|
| Tracker | Mark activities for any date |
| ToDo | Organise tasks |
| Dashboard | Review history and completion |
| Month View | See a whole month at once |
| Setup | Define the routine |

## Screenshots

### Sign in

<table>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/01-sign-in.png" alt="Sign in" width="100%" /><br/><sub>Sign in</sub></td>
</tr>
</table>

### Themes and tracker

<table>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/02-tracker-dark.png" alt="Tracker (Dark)" width="100%" /><br/><sub>Tracker (Dark)</sub></td>
<td align="center" valign="top" width="50%"><img src="00_UT/19-app-tracker-past-date.png" alt="Past date (Purple)" width="100%" /><br/><sub>Past date (Purple)</sub></td>
</tr>
</table>

### ToDo, dashboard and month view

<table>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/03-todo-dark.png" alt="ToDo" width="100%" /><br/><sub>ToDo</sub></td>
<td align="center" valign="top" width="50%"><img src="00_UT/04-dashboard-dark.png" alt="Dashboard" width="100%" /><br/><sub>Dashboard</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/05-month-view-light.png" alt="Month View: daily" width="100%" /><br/><sub>Month View: daily</sub></td>
<td align="center" valign="top" width="50%"><img src="00_UT/06-month-view-weekly-light.png" alt="Month View: weekly" width="100%" /><br/><sub>Month View: weekly</sub></td>
</tr>
</table>

### Setup

<details><summary>View screenshots</summary><br/>

<table>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/07-setup-daily-purple.png" alt="Daily activities" width="100%" /><br/><sub>Daily activities</sub></td>
<td align="center" valign="top" width="50%"><img src="00_UT/08-setup-weekly-purple.png" alt="Weekly activities" width="100%" /><br/><sub>Weekly activities</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/09-setup-edit-activity-purple.png" alt="Editing an activity" width="100%" /><br/><sub>Editing an activity</sub></td>
</tr>
</table>

</details>

### PWA

<details><summary>View screenshots</summary><br/>

<table>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/11-pwa-install-prompt.png" alt="Install prompt" width="100%" /><br/><sub>Install prompt</sub></td>
<td align="center" valign="top" width="50%"><img src="00_UT/12-pwa-install-confirm.png" alt="Confirm install" width="100%" /><br/><sub>Confirm install</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/13-pwa-installing.png" alt="Installing" width="100%" /><br/><sub>Installing</sub></td>
<td align="center" valign="top" width="50%"><img src="00_UT/14-pwa-installed.png" alt="Installed" width="100%" /><br/><sub>Installed</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/15-app-todo.png" alt="Installed app" width="100%" /><br/><sub>Installed app</sub></td>
<td align="center" valign="top" width="50%"><img src="00_UT/16-app-todo-add-task.png" alt="Adding a task" width="100%" /><br/><sub>Adding a task</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/17-app-todo-task-added.png" alt="Task added" width="100%" /><br/><sub>Task added</sub></td>
<td align="center" valign="top" width="50%"><img src="00_UT/18-app-window-menu.png" alt="App window menu" width="100%" /><br/><sub>App window menu</sub></td>
</tr>
</table>

</details>

### Mobile layout

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="00_UT/21-mobile-tracker.png" alt="Tracker" width="100%" /><br/><sub>Tracker</sub></td>
<td align="center" valign="top" width="33%"><img src="00_UT/22-mobile-tracker-past-date.png" alt="Past date" width="100%" /><br/><sub>Past date</sub></td>
<td align="center" valign="top" width="33%"><img src="00_UT/23-mobile-todo.png" alt="ToDo" width="100%" /><br/><sub>ToDo</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="33%"><img src="00_UT/24-mobile-dashboard.png" alt="Dashboard" width="100%" /><br/><sub>Dashboard</sub></td>
<td align="center" valign="top" width="33%"><img src="00_UT/25-mobile-month-view.png" alt="Month View" width="100%" /><br/><sub>Month View</sub></td>
<td align="center" valign="top" width="33%"><img src="00_UT/26-mobile-setup.png" alt="Setup" width="100%" /><br/><sub>Setup</sub></td>
</tr>
</table>

### Reminders and Get App

<table>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/10-dashboard-notification-permission.png" alt="Notification permission" width="100%" /><br/><sub>Notification permission</sub></td>
<td align="center" valign="top" width="50%"><img src="00_UT/27-desktop-reminder-notification.png" alt="Desktop reminder" width="100%" /><br/><sub>Desktop reminder</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><img src="00_UT/20-app-get-app-menu.png" alt="Get App menu" width="100%" /><br/><sub>Get App menu</sub></td>
</tr>
</table>

## Key Features

### Daily routine
- Daily activities with category and time, and weekly activities shown on their weekdays.
- Completion history by date and a month grid.
- Completion percentage based on daily activities plus the weekly activities scheduled that day.
- Dark, Light and Purple themes.
- A default routine is loaded when the activity list is empty.
- Activity categories: Salah, Health, Islamic Learning, Programming, Learning, Work, Aptitude, English / Interview, Family & Social, Life Skills, Personal, Reflection / Night, Other / Custom.

### Tasks
- Smart lists (Tasks, Important, Planned), five categories and search.
- Optional due date and time, stars and a Completed section.
- Drag and drop with a mouse to reorder or move between lists.
- On the mobile layout, hold a task and drag it to reorder or move it.

### Platform
- Installable as a PWA.
- JSON export and import of activities, settings and history (to-dos excluded).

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

### Backup

**Export** downloads `personal-habit-tracker-backup-DD-MMM-YY.json` containing activities, their categories and times, and history. **Import** asks for confirmation, replaces those three data sets and reloads the page. To-do items are not part of the backup.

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

## Reminders

Turn on **🔔 Reminders** in the header and allow notifications. A task with a due date and time notifies at that time; a task with only a date notifies at 09:00.

- **App open or in the background:** works with no extra setup, although some browsers and phones pause background tabs.
- **App closed:** needs Web Push. Add the four optional variables from `.env.example` to Vercel, redeploy, then run `supabase/reminders.sql` once.
- **iPhone and iPad:** add the app to the Home Screen first.

## Password reset

**Forgot password?** on the sign-in screen emails a link that opens `/reset-password`. Set up once in the Supabase dashboard:

1. **Authentication > Emails > SMTP settings:** enable custom SMTP with `smtp-relay.brevo.com`, port `587`, your Brevo SMTP login and SMTP key (not the API key), and a sender address verified in Brevo.
2. **Authentication > URL Configuration:** set the Site URL to `https://habit-tracker-riyaz.vercel.app` and add `https://habit-tracker-riyaz.vercel.app/reset-password` and `http://localhost:3000/reset-password` to Redirect URLs.

## Get App menu

The header links to the web, Windows and Android versions (connected and stand-alone).

## Engineering Challenges

| Challenge | Solution |
|---|---|
| Devices overwriting each other | Three-way merge against the last synced value, with a conditional write on `updated_at` and retry |
| Different task date formats across clients | One `due` / `dueTime` model, converting older data when read |
| Forms saving stale whole objects | Changes are merged against the value the page originally loaded |
| Rapid consecutive actions | Writes are serialised in a queue |

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Styling | CSS custom properties |
| Data and auth | Supabase (`@supabase/supabase-js`) |
| Offline shell | Service worker and web manifest |
| Hosting | Vercel |

## System Architecture

```mermaid
flowchart LR
  W[Web · Next.js] <--> A
  D[Windows · Electron] <--> A
  M[Android · React Native] <--> A
  subgraph Supabase
    A[Auth and API] --> DB[(user_data)]
    DB --> R[Realtime]
  end
  R --> W & D & M
```

### Synchronisation flow

```mermaid
sequenceDiagram
  participant A as Device A
  participant S as Supabase
  participant B as Device B
  A->>S: Read current row
  A->>A: Merge local change
  A->>S: Write if updated_at is unchanged
  alt Row changed meanwhile
    A->>S: Read, merge and retry
  end
  S-->>B: Realtime event
  B->>S: Read latest data
```

## Architectural Decisions

| Decision | Reason |
|---|---|
| Supabase without a custom server | One backend for three clients |
| One JSON document per data type | Small schema that maps directly to app state |
| Client-side three-way merge | Keeps edits to different items from several devices |
| Conditional writes on `updated_at` | Detects concurrent writes |
| Row-level security | Access is enforced by the database |

## Application Architecture

```mermaid
flowchart TD
  L[layout] --> Shell[AppShell: header, theme, export/import]
  Shell --> Gate[AuthGate]
  Gate --> P[tracker · todo · dashboard · month-view · setup]
  P --> Store[lib/store.js]
  Store --> Cloud[lib/cloud.js]
  Cloud --> DB[(Supabase)]
  DB --> Live[useRemoteVersion] --> P
```

| Module | Responsibility |
|---|---|
| `components/AppShell.jsx` | Header, themes, navigation, backup, sign-out |
| `components/AuthGate.jsx` | Session handling and sign-in form |
| `components/PWARegister.jsx` | Service worker registration and install prompt |
| `lib/store.js` | Data access, serialised writes |
| `lib/cloud.js` | Three-way merge and conditional writes |
| `lib/due.js` | Task date rules |
| `lib/useRemoteVersion.js` | Reload on remote changes, focus or reconnect |

## Backend and Database

Supabase provides authentication, the Postgres database and change notifications.

All apps use one table, `public.user_data`, with one row per user and data type.

| Column | Type | Purpose |
|---|---|---|
| `user_id` | `uuid` | Owner (`auth.users`) |
| `key` | `text` | Data type |
| `value` | `jsonb` | Data |
| `device` | `text` | Client that last wrote |
| `updated_at` | `timestamptz` | Last write; used to detect concurrent writes |

| `key` | `value` |
|---|---|
| `activities` | `{ "daily": [names], "weekly": [{ "name", "days" }] }` |
| `activity_meta` | `{ name: { "category", "time" } }` |
| `activity_history` | `{ "YYYY-MM-DD": { "daily": {}, "weekly": {} } }` |
| `personal-tracker-todos` | Ordered task list |

```json
{ "id": 1798000000000, "task": "Attend lecture", "category": "Learning", "completed": false,
  "important": false, "note": "", "due": "2026-12-23", "dueTime": "11:59",
  "createdAt": "2026-12-23T04:30:00.000Z" }
```

`due` and `dueTime` are empty strings when not set.

<details><summary>SQL schema</summary>

```sql
create table if not exists public.user_data (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key text not null,
  value jsonb not null,
  device text,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

alter table public.user_data enable row level security;

drop policy if exists "own rows" on public.user_data;
create policy "own rows" on public.user_data
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.user_data to authenticated;

alter publication supabase_realtime add table public.user_data;
```

</details>

## Viewing Data in Supabase

These optional views are for inspecting data; the app does not use them.

The Table Editor shows `public.user_data` as one row per dataset, with the details inside `value`. To see one row per task or completion, create the views below.

1. Open your project in the Supabase dashboard and go to **SQL Editor**.
2. Start a new query, paste the SQL shown below and click **Run**. A "Success" message with no rows is expected.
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
<summary><b>SQL for the report views</b></summary>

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

## API Reference

<details>
<summary>View api reference</summary>
<br/>

Pages call `apiFetch(path, options)` in `lib/store.js`. These are in-browser routes over Supabase, not HTTP endpoints.

| Method | Path | Operation |
|---|---|---|
| `GET`, `POST` | `/api/activities` | Read or save the routine |
| `GET`, `POST` | `/api/activities/meta` | Read or save categories and times |
| `GET`, `POST` | `/api/history` | Read history or mark one activity |
| `GET`, `POST` | `/api/todos` | Read or add tasks |
| `PATCH`, `DELETE` | `/api/todos/:id` | Change or remove a task |
| `POST` | `/api/todos/reorder` | Move a task |
| `GET`, `POST` | `/api/backup` | Export or restore |
| `POST` | `/api/activities/rename` | Rename an activity and move its history, category and time |

</details>

### Reminder endpoint

`GET /api/reminders` is the only server (HTTP) route. It sends due reminders to registered browsers (Web Push) and phones (Expo Push).

| Item | Detail |
|---|---|
| Authorization | `Authorization: Bearer <CRON_SECRET>` |
| Success | `{ "sent": 0, "failed": 0 }` |
| `401` | Wrong or missing secret |
| `503` | Push variables not configured |
| `500` | Database query failed |

## Authentication and Security

- Email and password accounts through Supabase Auth, with persistent sessions.
- Row-level security restricts every row to its owner (`auth.uid() = user_id`).
- Clients use only the publishable key.
- Signing out ends the session on that device.
- Local caches and exported backups are not encrypted by the application.
- The secret (`service_role`) key is used only by the server reminder route. Never expose it in a `VITE_` or `NEXT_PUBLIC_` variable.
- Anyone who can open the app can create an account. To stop this, turn off new sign-ups in Supabase's Authentication settings.

## Third-Party Integrations

| Service | Use |
|---|---|
| Supabase | Authentication, database, realtime |
| Vercel | Hosting and deployment |
| Web Push (`web-push`) | Browser reminders |
| Expo Push | Android app reminders |
| Brevo | SMTP for password reset email |

## Project Structure

<details>
<summary>View project structure</summary>
<br/>

```text
├── src/
│   ├── app/                  # tracker, todo, dashboard, month-view, setup, reset-password
│   │   ├── api/reminders/    # Reminder sender (server route)
│   │   ├── styles/           # Page and motion styles
│   │   └── manifest.js       # PWA manifest
│   ├── components/           # App shell, sign-in, navigation, reminders, PWA
│   │   └── todo/             # Mobile ToDo, task sheet, hold-to-drag
│   └── lib/                  # store, cloud (merge), due, reminders, push, supabase
├── public/                   # Service worker, offline page, icons
├── supabase/                 # schema.sql, reminders.sql
├── scripts/init-db.js        # Legacy MongoDB setup script (not used)
├── utils/                    # Code file merger utility
├── 00_File_Merger_Tool/      # Code file merger utility
├── 00_UT/                    # Screenshots used in this README
├── next.config.mjs
└── .env.example
```

</details>

## Environment and Configuration

Variables in `.env.local` locally, and in Vercel project settings for deployment. Read at build time.

| Variable | Purpose |
|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Publishable API key |

Optional, only for reminders while the app is closed:

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Browser | Web Push public key |
| `VAPID_PRIVATE_KEY` | Server | Web Push private key |
| `CRON_SECRET` | Server | Protects `/api/reminders` |
| `SUPABASE_SERVICE_ROLE_KEY` | Server | Lets the reminder job read each user's tasks |
| `VAPID_SUBJECT` | Server | Contact URL for Web Push; defaults to the live app URL |

Generate the VAPID key pair once with `npx web-push generate-vapid-keys`. `.env.example` contains placeholder values for these; delete those lines if you are not using push. In `supabase/reminders.sql`, replace `YOUR_CRON_SECRET`, and change the URL if you deploy to another domain.

## Installation and Local Development

### Supabase

1. Create a project at [supabase.com](https://supabase.com) and run the [SQL schema](#backend-and-database) in the SQL Editor.
2. For immediate sign-in, turn off **Authentication → Sign In / Providers → Email → Confirm email**.
3. Copy the project URL and publishable key.

### Application

Requirements: Node.js 22 LTS or later.

Create `.env.local`:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

To move data from the earlier MongoDB version, use **Export** there and **Import** here. Import replaces activities and history. To-dos are not included.

## Deployment

### Vercel

1. Push the project to GitHub.
2. In [Vercel](https://vercel.com), choose **Add New → Project** and import it (set **Root Directory** if the app is in a subfolder).
3. Add both environment variables above.
4. Click **Deploy**. Later pushes deploy automatically.

Variables are read at build time, so redeploy after changing them.

### Install as an app

Open the [live app](https://habit-tracker-riyaz.vercel.app/). In Chrome or Edge choose **Install app**; on Android use **⋮ → Add to Home screen**.

## Error Handling and Validation

<details>
<summary>View error handling and validation</summary>
<br/>

| Situation | Behaviour |
|---|---|
| Load or save fails | An alert explains the failure |
| Signed out | Sign-in form is shown |
| Invalid backup | Rejected with a message |
| Restore | Requires confirmation |
| Offline page load | Cached page or offline page |
| Concurrent write | Re-read and retried, up to five attempts |

</details>

## Performance

- Pages are statically prerendered.
- Static assets are served cache-first by the service worker; pages network-first.
- Writes run one at a time.
- Unchanged values are not written.

## Implementation Highlights

**Three-way merge.** Each change is compared with the last value the client saw and the latest cloud value. Additions, deletions and ordering are combined; for the same field, the later write wins.

**Ordered tasks.** List order is stored data, so manual reordering syncs across devices.

**Shared date rules.** `due` (`YYYY-MM-DD`) and `dueTime` (`HH:mm`) are optional, and older task formats are converted when read.

## Testing and Code Quality

The project has no automated test suite. `npm run build` is the available check. The `lint` script calls `next lint`, which is not available in Next.js 16.

The images in [`00_UT/`](00_UT) are captures from manual testing.

## Troubleshooting

<details>
<summary>View troubleshooting</summary>
<br/>

| Problem | Solution |
|---|---|
| “Supabase is not set up” | Add both variables and rebuild or redeploy |
| Old version still shows | Reload twice, or reinstall the PWA |
| Data not syncing | Use the same account and latest version on every device; check the connection |
| Cannot sign in | Check the project URL and key; confirm the email or disable confirmation |

</details>

## Related Applications

Personal Habit Tracker is available on three platforms. All three use the same Supabase account and data.

| Platform | Get the app | Source code |
|---|---|---|
| **Web** (this project) | [Open live app](https://habit-tracker-riyaz.vercel.app/tracker) | [Repository](https://github.com/786riyaz/Personal_Habit_Tracker___NextJS) |
| **Windows** | [Download](https://github.com/786riyaz/Electron___Projects/releases/tag/Personal_Habit_Tracker_3_SupaBase_FireBase) | [Repository](https://github.com/786riyaz/Electron___Projects/tree/main/03_Personal_Habit_Tracker-Supabase-Firebase) |
| **Android** | [Download APK](https://github.com/786riyaz/React_Native___Projects/releases/tag/Personal_Habit_Tracker_3_Supabase_FireBase) | [Repository](https://github.com/786riyaz/React_Native___Projects/tree/main/03_Personal_Habit_Tracker-Supabase-Firebase) |

```mermaid
flowchart LR
  W[Web] <--> S[(Supabase)]
  D[Windows] <--> S
  M[Android] <--> S
```

## Developer

**Riyaz Pathan** · [GitHub @786riyaz](https://github.com/786riyaz) · [moh.riyazpathan@gmail.com](mailto:moh.riyazpathan@gmail.com)
