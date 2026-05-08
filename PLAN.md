# Track My Days — Project Plan

## Why This Exists

As a Canadian crossing the US/Canada border regularly, I need to stay under **180 days in the US per rolling 365-day period**. I was paying $6.20/month for a phone app (TrackingDays) to monitor this. This project replaces it with a self-built, free alternative I own and control.

## How Days Are Counted

The rule mirrors how the Canadian government counts days:
- Any amount of time spent in a country on a given date = **1 full day** for that country
- A day where I cross the border = **1 day for each country** (split day)
- The window is **rolling 365 days**, not a calendar year

Example: If I leave Canada at 11pm and arrive in the US at 11:05pm, that's still 1 USA day.

## What This Builds

A personal travel tracker with three parts:

### 1. Automated Location Logging (iOS Shortcuts)
Three automations run in the background, no phone interaction required:

- **Geofence — US side**: When my phone enters the Port Huron, MI area (Bluewater Bridge crossing), automatically logs a USA day
- **Geofence — Canada side**: When my phone enters the Sarnia, ON area, automatically logs a Canada day
- **Daily 9am check**: Grabs my current GPS location and logs whichever country I'm in

The geofences handle crossing days (both countries get logged). The daily check fills in every other day. On a crossing day, I get two entries — one from the morning check, one from the geofence trigger — correctly recording both countries.

For rare crossings at other points (maybe once a year), there's a manual entry form on the dashboard.

### 2. Backend API (Cloudflare Worker + D1)
A lightweight API deployed on Cloudflare's edge network:

- Receives location events from iOS Shortcuts via authenticated HTTP requests
- Stores entries in a **Cloudflare D1** database (SQLite)
- Deduplicates: if the same country is logged twice on the same date, only one record is kept
- Endpoints: log an entry, fetch all entries, fetch rolling 365-day summary, manual entry

Data model is simple:

| Field | Type | Notes |
|---|---|---|
| date | TEXT | YYYY-MM-DD |
| country | TEXT | 'CA' or 'US' |
| source | TEXT | 'geofence', 'daily', or 'manual' |
| created_at | TEXT | timestamp |

### 3. Dashboard (Cloudflare Pages)
A password-protected web app I can open on my phone:

- **Rolling 365-day totals**: USA days used, Canada days, days remaining before hitting 180
- **Visual warning** when approaching the 180-day limit
- **Full transaction history**: every logged day, sortable, filterable
- **Manual entry form** for edge cases

## Why These Technology Choices

**Cloudflare (Worker + D1 + Pages)**
- All three services have a free tier that covers this use case with enormous headroom
- D1 never pauses inactive databases (unlike some free database providers)
- 5GB D1 storage free; this app will use maybe 1–2MB over 10 years
- One account, one provider, simple deployment via Wrangler CLI

**iOS Shortcuts**
- Built into iPhone, no third-party app needed
- Supports geofencing automations that run in the background without user interaction
- Free, reliable, no subscription

**No dedicated mobile app**
- The dashboard is a mobile-optimized web app — works fine as a browser bookmark or PWA on the home screen
- Avoids Apple Developer account fees ($99/year)

## Security

- All API requests require a secret bearer token (stored as a Cloudflare environment secret, never in code)
- Dashboard is protected with a username + password (also stored as Cloudflare secrets)
- No personal data is stored in the GitHub repository
- The repo can be fully public — someone else could fork it and run their own instance with their own credentials

## Build Order

- [ ] 1. Cloudflare account setup + Wrangler CLI
- [ ] 2. D1 database creation and schema
- [ ] 3. Cloudflare Worker (API endpoints)
- [ ] 4. Dashboard (HTML/CSS/JS, deployed to Cloudflare Pages)
- [ ] 5. iOS Shortcuts setup (geofences + daily automation)
- [ ] 6. End-to-end testing
- [ ] 7. GitHub repo (verify no secrets in files)
