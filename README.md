# Track My Days

A personal travel day tracker for monitoring time spent in Canada vs the USA, built to stay under the 180-day US limit in any rolling 365-day period. Specifically wired for automating frequent border crossings in the same location (uses geofencing), with optional manual entries as well.

Replaces a $6/month phone app with a self-hosted solution that costs $0 to run.

## How it works

**Counting rule:** Any time spent in a country on a given date = 1 full day for that country. A day where you cross the border counts as 1 day for each country. This matches how the Canadian and American governments count days for residency purposes.

**Automated tracking:** Three iOS Shortcuts run in the background with no manual interaction required:
- A geofence on the US side of the border — fires when you cross into the US
- A geofence on the Canada side — fires when you cross back
- A daily 9am automation — checks your current GPS location and logs it, covering days when you don't cross

Duplicate entries (e.g. the geofence and the daily check both firing on the same day for the same country) are silently ignored at the database level.

**Dashboard:** A password-protected web app showing your rolling 365-day totals, a progress bar toward the 180-day US limit, and your full day-by-day history.

## Stack

| Layer | Technology |
|---|---|
| Backend API | [Cloudflare Workers](https://workers.cloudflare.com/) |
| Database | [Cloudflare D1](https://developers.cloudflare.com/d1/) (SQLite) |
| Frontend | Vanilla HTML/CSS/JS served from the Worker |
| Automation | iOS Shortcuts (geofencing + time-based) |

Everything runs on Cloudflare's free tier. At ~2 entries/week, the database will use well under 1MB over 10 years (far below the 5GB free limit).

## Project structure

```
├── src/
│   └── index.js        # Cloudflare Worker — API + dashboard HTML
├── scripts/
│   └── import-csv.js   # One-time import tool for CSV (TrackingDays export)
├── schema.sql          # D1 database schema
└── wrangler.toml       # Cloudflare Worker config
```

## API

All endpoints require `Authorization: Bearer <token>`.

| Method | Path | Description |
|---|---|---|
| `GET` | `/` | Dashboard web app |
| `POST` | `/api/log` | Log a day (used by iOS Shortcuts) |
| `POST` | `/api/manual` | Add a manual entry |
| `GET` | `/api/summary` | Rolling 365-day totals |
| `GET` | `/api/entries` | Full entry history |
| `DELETE` | `/api/entries/:id` | Delete an entry |

### Log entry request body

```json
{
  "country": "CA",
  "source": "geofence",
  "date": "2026-05-07"
}
```

`country` is `CA` or `US`. `source` is `geofence`, `daily`, or `manual`.

## Deploy your own

1. Install [Wrangler](https://developers.cloudflare.com/workers/wrangler/) and log in: `wrangler login`
2. Create a D1 database: `wrangler d1 create track-my-days`
3. Update `wrangler.toml` with your database ID
4. Apply the schema: `wrangler d1 execute track-my-days --file=schema.sql --remote`
5. Set your API token: `echo "your-secret-token" | wrangler secret put API_TOKEN`
6. Deploy: `wrangler deploy`
7. Set up iOS Shortcuts pointing to your Worker URL with your token in the `Authorization: Bearer` header
8. On your phone, open the site in browser, enter your API token, and copy that final URL. Click "Share" at the bottom of your screen and Add to Homescreen to create an "app" you can open on your phone.

## Security

- All API endpoints require a bearer token stored as a Cloudflare secret (never in code)
- The dashboard has its own login screen requiring the same token
- No personal data is stored in this repository; all travel history lives in your private D1 database
- This repo can be public; anyone deploying it needs their own Cloudflare account and their own token

## Future Features

- Trigger notification of some kind if logging has failed or not occurred for more than 24 hours
- Trigger notification of some kind if reaching only 5 days remaining in 180 day limit 
- Possibly trigger notification for border crossing being logged? Not of regular daily logging though.