#!/usr/bin/env node
// One-time import script: converts TrackingDays CSV export to SQL inserts.
// Usage: node scripts/import-csv.js
// Then: wrangler d1 execute track-my-days --file=import.sql --remote

const fs   = require('fs');
const path = require('path');

const MONTHS = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4,  Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11
};

function parseDate(str) {
  const [d, mon, y] = str.trim().split(' ');
  return new Date(parseInt(y), MONTHS[mon], parseInt(d));
}

function fmt(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const csvPath = path.join(__dirname, '../docs/planning/trackingdays_2026-05-07_224022.csv');
const csv     = fs.readFileSync(csvPath, 'utf-8');
const lines   = csv.split('\n').slice(1); // skip header row

const pairs = [];

for (const line of lines) {
  const cols = line.split(',');
  if (cols.length < 3) continue;

  const country = cols[0].trim();
  const arrStr  = cols[1].trim();
  const depStr  = cols[2].trim();

  let code;
  if      (country === 'Canada')        code = 'CA';
  else if (country === 'United States') code = 'US';
  else continue; // skip United Kingdom, Transit, totals rows

  if (!arrStr || arrStr === '-' || arrStr === 'Arrival') continue;

  const arrival   = parseDate(arrStr);
  const departure = parseDate(depStr);
  const cur       = new Date(arrival);

  while (cur <= departure) {
    pairs.push([fmt(cur), code]);
    cur.setDate(cur.getDate() + 1);
  }
}

// Deduplicate (CSV sometimes has overlapping ranges for the same country)
const seen   = new Set();
const unique = pairs.filter(([date, country]) => {
  const key = date + '|' + country;
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});

// Wrap in a transaction for speed and atomicity
const sql = unique.map(([date, country]) =>
  `INSERT OR IGNORE INTO entries (date, country, source, created_at) VALUES ('${date}', '${country}', 'import', datetime('now'));`
).join('\n');

const outPath = path.join(__dirname, '../import.sql');
fs.writeFileSync(outPath, sql);
console.log(`Done: ${unique.length} unique entries written to import.sql`);
console.log(`(${pairs.length - unique.length} duplicates removed)`);
