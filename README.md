<div align="center">

# Activity Tracker

**A full-stack daily and weekly routine tracker with a to-do board, progress dashboard and month-at-a-glance history.**

![Next.js](https://img.shields.io/badge/Next.js-15.3-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=black)
![MySQL](https://img.shields.io/badge/MySQL-mysql2-4479A1?logo=mysql&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-3%20Themes-1572B6?logo=css3&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)

### [View Live Application](https://habit-tracker-riyaz.vercel.app/tracker)

<img src="00_UT/01_Tracker-Dark.png" width="90%" alt="Tracker in dark theme" />

</div>

---

## Table of Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Frontend Architecture](#frontend-architecture)
- [Backend Architecture](#backend-architecture)
- [Database](#database)
- [API Reference](#api-reference)
- [Security](#security)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Error Handling and Validation](#error-handling-and-validation)
- [Performance](#performance)
- [Deployment](#deployment)
- [Code Quality](#code-quality)

## Overview

Activity Tracker turns a structured day into a checklist. Recurring **daily activities** are ordered by scheduled time, and **weekly activities** appear only on their assigned weekdays. Each completion is saved to MySQL and reflected in the Dashboard and Month View.

The application also provides a categorised to-do list, a setup screen for managing activities, JSON backup and restore, and three visual themes. A default routine covering prayer, health, learning, programming, work and family time is loaded when the activity list is empty.

## Screenshots

### Themes

| Dark | Light | Purple |
|:---:|:---:|:---:|
| <img src="00_UT/01_Tracker-Dark.png" alt="Dark theme" /> | <img src="00_UT/01_Tracker-Light.png" alt="Light theme" /> | <img src="00_UT/01_Tracker-Purple.png" alt="Purple theme" /> |

### Tracking and Tasks

| Completed Activities | To-Do List |
|:---:|:---:|
| <img src="00_UT/02_Finished_Tasks.png" alt="Completed activities" /> | <img src="00_UT/03_To_Do_List.png" alt="To-do list" /> |

### Progress and History

<p align="center">
  <img src="00_UT/04_Dashboard.png" width="90%" alt="Dashboard" />
</p>
<p align="center">
  <img src="00_UT/05_Month_View.png" width="90%" alt="Month view" />
</p>

### Activity Setup

<p align="center">
  <img src="00_UT/05_Setup%20Page.png" width="90%" alt="Setup page" />
</p>

## Key Features

| Page | Route | Capabilities |
|---|---|---|
| Tracker | `/tracker` | Date navigation, one-tap completion, daily and weekly counters |
| To-Do | `/todo` | Add, complete and delete tasks in five categories |
| Dashboard | `/dashboard` | Date history, completion percentage, Done/Missed detail |
| Month View | `/month-view` | Colour-coded grid of every activity across a month |
| Setup | `/setup` | Add, edit and remove activities; set category, time and weekdays |

The root route `/` redirects to `/tracker`. **Export**, **Import** and the theme switcher are available in the header of every page.

### Daily and Weekly Tracking
`tracker/page.jsx` loads activities, history and metadata in parallel. It filters weekly activities by the selected date's weekday and sorts daily activities by time. Ticking an item updates the screen immediately, then saves it through `POST /api/history`.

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
Tasks are grouped into Learning, Notes, Doubt, Work and Personal. Create, toggle and delete actions update the interface first, then call the `/api/todos` routes.

### Backup and Restore
**Export** downloads `tracker-backup-YYYY-MM-DD.json` containing activities, metadata and history. **Import** asks for confirmation, replaces those three datasets and reloads the page. To-do items are not part of the backup.

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15.3.3 (App Router) |
| UI | React 19 |
| Styling | Plain CSS with custom properties |
| API | Next.js Route Handlers |
| Database | MySQL |
| Driver | `mysql2` 3.x (promise API, connection pool) |
| Linting | ESLint 9, `eslint-config-next` |
| Hosting | Vercel |

## System Architecture

```mermaid
flowchart LR
    U[Browser] --> P[React client pages]
    P -->|fetch / JSON| A[Next.js Route Handlers]
    A -->|parameterised SQL| L[mysql2 connection pool]
    L --> D[(MySQL)]
```

### Architectural Decisions

| Decision | Effect |
|---|---|
| Single Next.js codebase | UI and API are built and deployed together |
| Client-side data fetching | Pages stay interactive without full reloads |
| Optimistic updates | Ticking activities and editing tasks feels instant |
| Direct SQL through a shared pool | Small data layer with no ORM |
| Name-and-date keyed history | One row per activity per day, saved with an upsert |
| CSS variables per theme | Theme switching changes a single class |

### Completion Flow

```mermaid
sequenceDiagram
    actor User
    participant Page as Tracker page
    participant API as /api/history
    participant DB as activity_history
    User->>Page: Tick activity
    Page->>Page: Update local state
    Page->>API: POST {date, type, name, value}
    API->>DB: INSERT ... ON DUPLICATE KEY UPDATE
    API-->>Page: {ok: true}
```

## Frontend Architecture

| Module | Responsibility |
|---|---|
| `app/layout.jsx` | Root layout, global styles, application shell |
| `components/AppShell.jsx` | Header, theme cycling, backup export and import |
| `components/Navbar.jsx` | Navigation with active-route highlighting |
| `components/CategoryPill.jsx` | Category icon and colour badge |
| `lib/activityConfig.js` | Categories, default routine, time formatting, metadata lookup |

State is managed locally with `useState` and `useEffect`. Dark is the default theme, and the button cycles Dark → Light → Purple. Responsive breakpoints at 768px and 600px stack dashboard panels and activity rows and compact the month grid.

## Backend Architecture

Route handlers under `src/app/api` use a shared pool from `src/lib/db.js`, limited to 10 connections with queued waiting.

On the first `GET /api/activities` against an empty table, the handler inserts the default daily and weekly routine. Saving activities or metadata replaces the whole corresponding table with the submitted set.

## Database

The schema is created by `scripts/init-db.js`. Tables are related logically by activity name; there are no foreign key constraints.

```mermaid
erDiagram
    activities ||..o| activity_meta : "name"
    activities ||..o{ activity_history : "type + name"
    activities {
        int id PK
        enum type
        varchar name
        json days
    }
    activity_meta {
        int id PK
        varchar name UK
        varchar category
        varchar time_val
    }
    activity_history {
        int id PK
        varchar date_key
        enum type
        varchar name
        tinyint done
    }
    todos {
        bigint id PK
        text task
        varchar category
        tinyint completed
        varchar created_at
    }
```

<details>
<summary><b>Full SQL schema</b></summary>

```sql
CREATE TABLE IF NOT EXISTS activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('daily','weekly') NOT NULL,
  name VARCHAR(255) NOT NULL,
  days JSON DEFAULT NULL,
  UNIQUE KEY uq_type_name (type, name)
);

CREATE TABLE IF NOT EXISTS activity_meta (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  category VARCHAR(100) DEFAULT 'Other / Custom',
  time_val VARCHAR(10) DEFAULT ''
);

CREATE TABLE IF NOT EXISTS activity_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  date_key VARCHAR(10) NOT NULL,
  type ENUM('daily','weekly') NOT NULL,
  name VARCHAR(255) NOT NULL,
  done TINYINT(1) NOT NULL DEFAULT 0,
  UNIQUE KEY uq_history (date_key, type, name)
);

CREATE TABLE IF NOT EXISTS todos (
  id BIGINT PRIMARY KEY,
  task TEXT NOT NULL,
  category VARCHAR(100) NOT NULL DEFAULT 'Learning',
  completed TINYINT(1) NOT NULL DEFAULT 0,
  created_at VARCHAR(30) NOT NULL
);
```

</details>

## API Reference

All endpoints exchange JSON.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/activities` | List activities; seeds defaults if empty |
| POST | `/api/activities` | Replace all activities |
| GET | `/api/activities/meta` | Get category and time by activity name |
| POST | `/api/activities/meta` | Replace all metadata |
| GET | `/api/history` | Get completion history by date |
| POST | `/api/history` | Insert or update one completion |
| GET | `/api/todos` | List tasks |
| POST | `/api/todos` | Create a task |
| PATCH | `/api/todos/:id` | Set completion status |
| DELETE | `/api/todos/:id` | Delete a task |
| GET | `/api/backup` | Export activities, metadata and history |
| POST | `/api/backup` | Restore from a backup |

<details>
<summary><b>Request body examples</b></summary>

`POST /api/activities`
```json
{ "daily": ["Fajr Salah"], "weekly": [{ "name": "Habit Tracking Review", "days": ["Sun"] }] }
```

`POST /api/activities/meta`
```json
{ "Fajr Salah": { "category": "Salah", "time": "05:30" } }
```

`POST /api/history`
```json
{ "date": "2026-12-21", "type": "daily", "name": "Fajr Salah", "value": true }
```

`POST /api/todos`
```json
{ "id": 1797859200000, "task": "Revise SQL joins", "category": "Learning", "completed": false, "createdAt": "2026-12-21T12:00:00.000Z" }
```

`PATCH /api/todos/:id`
```json
{ "completed": true }
```

`POST /api/backup`
```json
{
  "activities": { "daily": ["Fajr Salah"], "weekly": [] },
  "customMeta": { "Fajr Salah": { "category": "Salah", "time": "05:30" } },
  "history": { "2026-12-21": { "daily": { "Fajr Salah": true }, "weekly": {} } }
}
```

</details>

## Security

| Area | Implementation |
|---|---|
| SQL injection | Request values are passed as bound query parameters |
| Output rendering | React escapes user-entered text |
| Credentials | Database settings are read from server-side environment variables |
| Destructive actions | Import and activity removal require confirmation in the UI |

The application is single-user and has **no authentication or authorization**. All API endpoints are accessible to anyone who can reach the deployment.

## Project Structure

```text
├── 00_UT/                    # Screenshots
├── scripts/
│   └── init-db.js            # Database and table creation
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── activities/   # Activities and metadata
│   │   │   ├── backup/       # Export and restore
│   │   │   ├── history/      # Completion history
│   │   │   └── todos/        # To-do CRUD
│   │   ├── dashboard/
│   │   ├── month-view/
│   │   ├── setup/
│   │   ├── styles/todo.css
│   │   ├── todo/
│   │   ├── tracker/
│   │   ├── globals.css
│   │   ├── layout.jsx
│   │   └── page.jsx
│   ├── components/
│   └── lib/
├── .env.sample
├── next.config.mjs
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 22.12 or later
- npm
- A running MySQL server

### Installation

```bash
git clone <repository-url>
cd <repository-folder>
npm install
cp .env.sample .env.local
```

### Environment Variables

Set these in `.env.local`:

| Variable | Purpose | Sample |
|---|---|---|
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USER` | MySQL user | `root` |
| `DB_PASSWORD` | MySQL password | your MySQL password |
| `DB_NAME` | Database name | `daily_tracker` |

### Initialise and Run

```bash
npm run db:init
npm run dev
```

Open `http://localhost:3000`.

| Script | Action |
|---|---|
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build |
| `npm start` | Production server on port 3000 |
| `npm run lint` | Lint the code |
| `npm run db:init` | Create the database and tables |

## Error Handling and Validation

- API handlers catch errors and return HTTP 500 with `{ "error": "message" }`.
- Task and activity names are trimmed, and empty entries are ignored.
- Duplicate activity names are blocked in Setup and by database unique keys.
- An import file that is not valid JSON produces an "Invalid backup file" alert.
- Data pages show a loading state while fetching.

## Performance

- Related data is requested in parallel with `Promise.all`.
- Database connections are reused through a pool.
- Seeding, metadata saves and restores use bulk inserts.
- Optimistic updates keep interactions responsive.

## Deployment

The application is hosted on [Vercel](https://habit-tracker-riyaz.vercel.app/tracker) and connects to MySQL using the environment variables above.

```mermaid
flowchart LR
    B[Browser] --> V[Vercel: Next.js pages and API]
    V --> M[(MySQL server)]
```

To deploy your own instance, import the repository into Vercel, add the five `DB_*` variables, and run the database initialisation against your MySQL server.

## Code Quality

ESLint is configured with the Next.js rule set and runs with `npm run lint`.
