<div align="center">

# Daily Routine Tracker (Web)

**Habit, routine and task tracker in the browser, installable as a PWA**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white) ![Supabase](https://img.shields.io/badge/Supabase-Auth_%7C_Postgres_%7C_Realtime-3FCF8E?logo=supabase&logoColor=white) ![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?logo=pwa&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?logo=vercel&logoColor=white)

[Open the live app](https://habit-tracker-riyaz.vercel.app/) · [Web](https://habit-tracker-riyaz.vercel.app/) · [Android](https://github.com/786riyaz/React_Native___Projects/releases/tag/Habit_Tracker_1_SupaBase) · [Windows](https://github.com/786riyaz/Electron___Projects/releases/tag/Habit_Tracker_2_SupaBase)

</div>

## Highlights

- **One account, three apps:** web, Android and Windows share live data.
- **Conflict-aware sync:** three-way merge with conditional writes.
- **Installable PWA** with service worker and offline fallback page.
- **Secure by design:** Supabase Auth and row-level security.

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Activity_Tracker_Black_Theme.png" alt="Dark" width="100%" /><br/><sub>Dark</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Activity_Tracker_Purple_Theme.png" alt="Purple" width="100%" /><br/><sub>Purple</sub></td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Activity_Tracker_White_Theme.png" alt="Light" width="100%" /><br/><sub>Light</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/02_Activity_Tracker_Task_Marking.png" alt="Marking activities" width="100%" /><br/><sub>Marking activities</sub></td>
</tr>
</table>

## Table of Contents

- [Highlights](#highlights)
- [Project Overview](#project-overview)
- [Screenshots](#screenshots)
- [Key Features](#key-features)
- [Engineering Challenges](#engineering-challenges)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Architectural Decisions](#architectural-decisions)
- [Application Architecture](#application-architecture)
- [Backend and Database](#backend-and-database)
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
- [Troubleshooting](#troubleshooting)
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

### Themes and tracker

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Activity_Tracker_Black_Theme.png" alt="Dark" width="100%" /><br/><sub>Dark</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Activity_Tracker_Purple_Theme.png" alt="Purple" width="100%" /><br/><sub>Purple</sub></td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/01_Activity_Tracker_White_Theme.png" alt="Light" width="100%" /><br/><sub>Light</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/02_Activity_Tracker_Task_Marking.png" alt="Marking activities" width="100%" /><br/><sub>Marking activities</sub></td>
</tr>
</table>

### ToDo, dashboard and month view

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/03_To_Do_List.png" alt="ToDo" width="100%" /><br/><sub>ToDo</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/04_Dashboard_Page_Review.png" alt="Dashboard" width="100%" /><br/><sub>Dashboard</sub></td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/05_Month_View.png" alt="Month View" width="100%" /><br/><sub>Month View</sub></td>
</tr>
</table>

### Setup

<details><summary>View screenshots</summary><br/>

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/05_Setup_Page_Daily_Task.png" alt="Daily activities" width="100%" /><br/><sub>Daily activities</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/05_Setup_Page_Weekly_Task.png" alt="Weekly activities" width="100%" /><br/><sub>Weekly activities</sub></td>
</tr>
</table>

</details>

### PWA

<details><summary>View screenshots</summary><br/>

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/06_PWA_Installation_0.png" alt="Install 1" width="100%" /><br/><sub>Install 1</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/06_PWA_Installation_1.png" alt="Install 2" width="100%" /><br/><sub>Install 2</sub></td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/06_PWA_Installation_2.png" alt="Install 3" width="100%" /><br/><sub>Install 3</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/06_PWA_Installation_3.png" alt="Install 4" width="100%" /><br/><sub>Install 4</sub></td>
</tr>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/07_PWA_Tracker.png" alt="Installed tracker" width="100%" /><br/><sub>Installed tracker</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/07_PWA_ToDo.png" alt="Installed ToDo" width="100%" /><br/><sub>Installed ToDo</sub></td>
</tr>
</table>

</details>

### Backup

<details><summary>View screenshots</summary><br/>

<table>
<tr>
<td align="center" width="50%" valign="top"><img src="00_UT/08_Export_Data.png" alt="Export" width="100%" /><br/><sub>Export</sub></td>
<td align="center" width="50%" valign="top"><img src="00_UT/09_Import_Data.png" alt="Import" width="100%" /><br/><sub>Import</sub></td>
</tr>
</table>

</details>

## Key Features

### Daily routine
- Daily activities with category and time, and weekly activities shown on their weekdays.
- Completion history by date and a month grid.
- Completion percentage based on daily activities plus the weekly activities scheduled that day.
- Dark, Light and Purple themes.

### Tasks
- Smart lists (Tasks, Important, Planned), five categories and search.
- Optional due date and time, stars and a Completed section.
- Drag and drop with a mouse to reorder or move between lists.

### Platform
- Installable as a PWA.
- JSON export and import of activities, settings and history (to-dos excluded).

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

</details>

## Authentication and Security

- Email and password accounts through Supabase Auth, with persistent sessions.
- Row-level security restricts every row to its owner (`auth.uid() = user_id`).
- Clients use only the publishable key.
- Signing out ends the session on that device.
- Local caches and exported backups are not encrypted by the application.

## Third-Party Integrations

| Service | Use |
|---|---|
| Supabase | Authentication, database, realtime |
| Vercel | Hosting and deployment |

## Project Structure

<details>
<summary>View project structure</summary>
<br/>

```text
src/
├── app/          # tracker, todo, dashboard, month-view, setup
├── components/   # app shell, sign-in, navigation
└── lib/          # store, cloud (merge), due, supabase
public/           # service worker, offline page
supabase/         # schema.sql
```

</details>

## Environment and Configuration

Variables in `.env.local` locally, and in Vercel project settings for deployment. Read at build time.

| Variable | Purpose |
|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Publishable API key |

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

## Developer

**Riyaz Pathan** · [GitHub @786riyaz](https://github.com/786riyaz) · [moh.riyazpathan@gmail.com](mailto:moh.riyazpathan@gmail.com)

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
