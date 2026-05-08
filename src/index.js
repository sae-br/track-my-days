const DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
  <title>Track My Days</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #0a0a0a;
      --surface: #141414;
      --surface2: #1e1e1e;
      --border: #2d2d2d;
      --text: #f2f2f2;
      --muted: #666;
      --ca: #e8433a;
      --ca-bg: rgba(232,67,58,0.1);
      --us: #3a7bd5;
      --us-bg: rgba(58,123,213,0.1);
      --warn: #f59e0b;
      --danger: #ef4444;
      --success: #22c55e;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      -webkit-font-smoothing: antialiased;
    }

    /* ── Login ─────────────────────────────────────── */
    #login-screen {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 24px;
    }

    .login-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 36px 28px;
      width: 100%;
      max-width: 380px;
    }

    .login-card h1 {
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.5px;
      margin-bottom: 6px;
    }

    .login-card .subtitle {
      color: var(--muted);
      font-size: 14px;
      margin-bottom: 28px;
    }

    /* ── Form controls ──────────────────────────────── */
    input[type="text"],
    input[type="date"],
    select {
      width: 100%;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 10px;
      color: var(--text);
      font-size: 16px;
      padding: 16px 14px;
      min-height: 48px;
      margin-bottom: 12px;
      outline: none;
      -webkit-appearance: none;
      appearance: none;
      display: block;
      font-family: inherit;
    }

    input:focus, select:focus { border-color: var(--us); }

    button {
      cursor: pointer;
      border: none;
      border-radius: 10px;
      font-size: 15px;
      font-weight: 600;
      padding: 13px 20px;
      font-family: inherit;
      transition: opacity 0.15s, transform 0.1s;
    }

    button:active { opacity: 0.75; transform: scale(0.98); }

    .btn-primary { background: var(--us); color: white; width: 100%; }

    .btn-ghost {
      background: transparent;
      color: var(--muted);
      border: 1px solid var(--border);
      padding: 7px 14px;
      font-size: 13px;
      border-radius: 8px;
    }

    .btn-delete {
      background: transparent;
      color: var(--border);
      font-size: 22px;
      line-height: 1;
      padding: 4px 8px;
      border-radius: 6px;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .btn-delete:hover { color: var(--danger); }

    .error-msg { color: var(--danger); font-size: 13px; margin-top: 10px; min-height: 18px; }
    .success-msg { color: var(--success); font-size: 13px; margin-top: 10px; min-height: 18px; }

    /* ── App layout ─────────────────────────────────── */
    #app { display: flex; flex-direction: column; min-height: 100vh; }

    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 20px;
      border-bottom: 1px solid var(--border);
      background: var(--bg);
      position: sticky;
      top: 0;
      z-index: 10;
    }

    .app-name { font-size: 17px; font-weight: 800; letter-spacing: -0.3px; }
    .app-date { font-size: 12px; color: var(--muted); margin-top: 2px; }

    main {
      flex: 1;
      padding: 20px;
      max-width: 600px;
      width: 100%;
      margin: 0 auto;
    }

    section { margin-bottom: 24px; }

    .section-label {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--muted);
      margin-bottom: 10px;
    }

    /* ── Summary cards ──────────────────────────────── */
    .summary-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 10px;
    }

    .summary-card {
      background: var(--surface);
      border: 1.5px solid var(--border);
      border-radius: 16px;
      padding: 18px 14px;
      text-align: center;
    }

    .summary-card.ca { border-color: var(--ca); background: var(--ca-bg); }
    .summary-card.us { border-color: var(--us); background: var(--us-bg); }

    .card-flag { font-size: 28px; margin-bottom: 6px; }

    .card-count {
      font-size: 48px;
      font-weight: 900;
      line-height: 1;
      letter-spacing: -2px;
      margin-bottom: 4px;
    }

    .ca .card-count { color: var(--ca); }
    .us .card-count { color: var(--us); }

    .card-label { font-size: 11px; color: var(--muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }

    /* ── Remaining bar ──────────────────────────────── */
    .remaining-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 16px 18px;
    }

    .remaining-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 12px;
    }

    .remaining-label { font-size: 13px; color: var(--muted); }

    .remaining-value {
      font-size: 28px;
      font-weight: 900;
      letter-spacing: -1px;
    }

    .remaining-value.safe  { color: var(--text); }
    .remaining-value.warn  { color: var(--warn); }
    .remaining-value.danger { color: var(--danger); }

    .progress-track {
      background: var(--surface2);
      border-radius: 99px;
      height: 8px;
      overflow: hidden;
      margin-bottom: 6px;
    }

    .progress-fill {
      height: 100%;
      border-radius: 99px;
      background: var(--us);
      width: 0%;
      transition: width 0.6s cubic-bezier(0.4,0,0.2,1);
    }

    .progress-fill.warn   { background: var(--warn); }
    .progress-fill.danger { background: var(--danger); }

    .progress-range {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: var(--muted);
    }

    .alert-box {
      margin-top: 12px;
      padding: 10px 14px;
      border-radius: 10px;
      font-size: 13px;
      font-weight: 500;
      line-height: 1.4;
      display: none;
    }

    .alert-box.warn   { background: rgba(245,158,11,0.1); border: 1px solid rgba(245,158,11,0.3); color: var(--warn); }
    .alert-box.danger { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); color: var(--danger); }

    /* ── Manual entry form ──────────────────────────── */
    .form-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 16px;
    }

    .form-hint { font-size: 12px; color: var(--muted); margin-bottom: 14px; line-height: 1.4; }

    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px; }
    .form-row input, .form-row select { margin-bottom: 0; }

    /* ── History ────────────────────────────────────── */
    .history-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
    }

    .history-group { border-bottom: 1px solid var(--border); }
    .history-group:last-child { border-bottom: none; }

    .group-date {
      padding: 10px 16px 4px;
      font-size: 11px;
      font-weight: 700;
      color: var(--muted);
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .history-row {
      display: flex;
      align-items: center;
      padding: 10px 16px;
      gap: 12px;
    }

    .row-flag { font-size: 24px; width: 30px; text-align: center; flex-shrink: 0; }
    .row-info { flex: 1; }
    .row-country { font-size: 14px; font-weight: 600; }
    .row-source { font-size: 12px; color: var(--muted); margin-top: 1px; }

    .empty-state {
      padding: 40px 20px;
      text-align: center;
      color: var(--muted);
      font-size: 14px;
      line-height: 1.6;
    }
  </style>
</head>
<body>

<!-- Login -->
<div id="login-screen">
  <div class="login-card">
    <h1>Track My Days &#x1F1E8;&#x1F1E6;</h1>
    <p class="subtitle">Enter your access token to continue</p>
    <input type="text" id="token-input" placeholder="Access token" autocomplete="off" spellcheck="false">
    <button class="btn-primary" id="login-btn">Continue</button>
    <div class="error-msg" id="login-error"></div>
  </div>
</div>

<!-- App -->
<div id="app" hidden>
  <header>
    <div>
      <div class="app-name">Track My Days</div>
      <div class="app-date" id="app-date"></div>
    </div>
    <button class="btn-ghost" id="logout-btn">Sign out</button>
  </header>

  <main>
    <!-- Summary -->
    <section>
      <div class="summary-grid">
        <div class="summary-card ca">
          <div class="card-flag">&#x1F1E8;&#x1F1E6;</div>
          <div class="card-count" id="ca-count">&#8212;</div>
          <div class="card-label">Canada</div>
        </div>
        <div class="summary-card us">
          <div class="card-flag">&#x1F1FA;&#x1F1F8;</div>
          <div class="card-count" id="us-count">&#8212;</div>
          <div class="card-label">USA</div>
        </div>
      </div>

      <div class="remaining-card">
        <div class="remaining-row">
          <span class="remaining-label">USA days remaining (rolling yr)</span>
          <span class="remaining-value safe" id="remaining-value">&#8212;</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" id="progress-fill"></div>
        </div>
        <div class="progress-range">
          <span>0 days used</span>
          <span>180 day limit</span>
        </div>
        <div class="alert-box" id="alert-box"></div>
      </div>
    </section>

    <!-- Manual entry -->
    <section>
      <div class="section-label">Add entry</div>
      <div class="form-card">
        <p class="form-hint">For non-Bluewater crossings, missed days, or corrections.</p>
        <div class="form-row">
          <input type="date" id="entry-date">
          <select id="entry-country">
            <option value="CA">&#x1F1E8;&#x1F1E6; Canada</option>
            <option value="US">&#x1F1FA;&#x1F1F8; USA</option>
          </select>
        </div>
        <button class="btn-primary" id="add-entry-btn">Add entry</button>
        <div id="entry-msg"></div>
      </div>
    </section>

    <!-- History -->
    <section>
      <div class="section-label">History</div>
      <div class="history-card" id="entries-list">
        <div class="empty-state">Loading&#8230;</div>
      </div>
    </section>
  </main>
</div>

<script>
  var token = null;

  // ── Auth ──────────────────────────────────────────────────────────────────

  document.getElementById('login-btn').addEventListener('click', doLogin);
  document.getElementById('token-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') doLogin();
  });
  document.getElementById('logout-btn').addEventListener('click', doLogout);

  function doLogin() {
    var t = document.getElementById('token-input').value.trim();
    var errEl = document.getElementById('login-error');
    errEl.textContent = '';
    if (!t) return;

    fetch('/api/summary', { headers: { 'Authorization': 'Bearer ' + t } })
      .then(function(res) {
        if (res.status === 401) { errEl.textContent = 'Invalid token. Try again.'; return; }
        if (!res.ok) { errEl.textContent = 'Server error. Try again.'; return; }
        return res.json().then(function(data) {
          token = t;
          sessionStorage.setItem('tmtok', t);
          showApp(data);
        });
      })
      .catch(function() { errEl.textContent = 'Connection failed. Check your internet.'; });
  }

  function doLogout() {
    sessionStorage.removeItem('tmtok');
    token = null;
    document.getElementById('app').hidden = true;
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('token-input').value = '';
    document.getElementById('login-error').textContent = '';
  }

  // ── App init ──────────────────────────────────────────────────────────────

  function showApp(summaryData) {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('app').hidden = false;

    var now = new Date();
    document.getElementById('app-date').textContent = now.toLocaleDateString('en-CA', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    document.getElementById('entry-date').value = y + '-' + m + '-' + d;

    renderSummary(summaryData);
    loadEntries();
  }

  // ── API helpers ───────────────────────────────────────────────────────────

  function apiFetch(path, opts) {
    var options = opts || {};
    options.headers = Object.assign({ 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' }, options.headers || {});
    return fetch(path, options);
  }

  function loadSummary() {
    return apiFetch('/api/summary').then(function(r) { return r.json(); }).then(renderSummary);
  }

  function loadEntries() {
    var list = document.getElementById('entries-list');
    list.innerHTML = '';
    apiFetch('/api/entries')
      .then(function(r) { return r.json(); })
      .then(function(data) { renderEntries(list, data.entries || []); })
      .catch(function() { list.innerHTML = '<div class="empty-state">Failed to load entries.</div>'; });
  }

  // ── Rendering ─────────────────────────────────────────────────────────────

  function renderSummary(data) {
    document.getElementById('ca-count').textContent = data.ca;
    document.getElementById('us-count').textContent = data.us;

    var used = data.us;
    var remaining = data.remaining;
    var pct = Math.min(100, (used / 180) * 100);

    var valEl  = document.getElementById('remaining-value');
    var fill   = document.getElementById('progress-fill');
    var alert  = document.getElementById('alert-box');

    valEl.textContent = remaining;
    fill.style.width  = pct + '%';

    valEl.className  = 'remaining-value safe';
    fill.className   = 'progress-fill';
    alert.className  = 'alert-box';
    alert.style.display = 'none';

    if (used >= 165) {
      valEl.className = 'remaining-value danger';
      fill.className  = 'progress-fill danger';
      alert.className = 'alert-box danger';
      alert.style.display = 'block';
      alert.textContent = 'Critical: only ' + remaining + ' USA days remaining in the rolling year. Plan ahead.';
    } else if (used >= 150) {
      valEl.className = 'remaining-value warn';
      fill.className  = 'progress-fill warn';
      alert.className = 'alert-box warn';
      alert.style.display = 'block';
      alert.textContent = 'Heads up: ' + remaining + ' USA days remaining in the rolling year.';
    }
  }

  function renderEntries(list, entries) {
    list.innerHTML = '';

    if (!entries.length) {
      var empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'No entries yet. Days logged by your iPhone will appear here.';
      list.appendChild(empty);
      return;
    }

    var groups = {};
    entries.forEach(function(e) {
      if (!groups[e.date]) groups[e.date] = [];
      groups[e.date].push(e);
    });

    Object.keys(groups).sort(function(a, b) { return b.localeCompare(a); }).forEach(function(date) {
      var group = document.createElement('div');
      group.className = 'history-group';

      var dateEl = document.createElement('div');
      dateEl.className = 'group-date';
      dateEl.textContent = formatDate(date);
      group.appendChild(dateEl);

      groups[date].forEach(function(entry) {
        var row = document.createElement('div');
        row.className = 'history-row';

        var flag = document.createElement('span');
        flag.className = 'row-flag';
        flag.textContent = entry.country === 'CA' ? '🇨🇦' : '🇺🇸';

        var info = document.createElement('div');
        info.className = 'row-info';

        var countryEl = document.createElement('div');
        countryEl.className = 'row-country';
        countryEl.textContent = entry.country === 'CA' ? 'Canada' : 'USA';

        var sourceEl = document.createElement('div');
        sourceEl.className = 'row-source';
        sourceEl.textContent = entry.source;

        var del = document.createElement('button');
        del.className = 'btn-delete';
        del.innerHTML = '&times;';
        del.title = 'Delete entry';
        (function(id) {
          del.addEventListener('click', function() { deleteEntry(id); });
        }(entry.id));

        info.appendChild(countryEl);
        info.appendChild(sourceEl);
        row.appendChild(flag);
        row.appendChild(info);
        row.appendChild(del);
        group.appendChild(row);
      });

      list.appendChild(group);
    });
  }

  function formatDate(str) {
    var p = str.split('-');
    return new Date(parseInt(p[0]), parseInt(p[1]) - 1, parseInt(p[2]))
      .toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  document.getElementById('add-entry-btn').addEventListener('click', function() {
    var date    = document.getElementById('entry-date').value;
    var country = document.getElementById('entry-country').value;
    var msgEl   = document.getElementById('entry-msg');
    msgEl.textContent = '';
    msgEl.className   = '';

    if (!date) {
      msgEl.className   = 'error-msg';
      msgEl.textContent = 'Please select a date.';
      return;
    }

    apiFetch('/api/manual', { method: 'POST', body: JSON.stringify({ date: date, country: country }) })
      .then(function(r) { return r.json(); })
      .then(function(data) {
        if (data.success) {
          msgEl.className   = 'success-msg';
          msgEl.textContent = 'Entry added.';
          setTimeout(function() { msgEl.textContent = ''; }, 3000);
          loadSummary();
          loadEntries();
        } else {
          msgEl.className   = 'error-msg';
          msgEl.textContent = data.error || 'Something went wrong.';
        }
      })
      .catch(function() {
        msgEl.className   = 'error-msg';
        msgEl.textContent = 'Failed to add entry.';
      });
  });

  function deleteEntry(id) {
    if (!confirm('Delete this entry?')) return;
    apiFetch('/api/entries/' + id, { method: 'DELETE' })
      .then(function() { loadSummary(); loadEntries(); })
      .catch(function() { alert('Failed to delete entry.'); });
  }

  // ── Startup ───────────────────────────────────────────────────────────────

  // Auto-login from URL hash: https://your-worker.workers.dev/#your-token
  var hashToken = window.location.hash.slice(1);
  var saved = hashToken || sessionStorage.getItem('tmtok');
  if (saved) {
    token = saved;
    apiFetch('/api/summary')
      .then(function(r) {
        if (r.status === 401) { sessionStorage.removeItem('tmtok'); token = null; return; }
        return r.json().then(function(data) {
          sessionStorage.setItem('tmtok', saved);
          // Remove token from URL bar without reloading (keeps bookmark clean separately)
          history.replaceState(null, '', '/');
          showApp(data);
        });
      })
      .catch(function() {});
  }
</script>
</body>
</html>`;

// ── API handlers ──────────────────────────────────────────────────────────────

async function handleSummary(env) {
  const row = await env.DB.prepare(
    `SELECT
      COUNT(CASE WHEN country = 'CA' THEN 1 END) AS ca,
      COUNT(CASE WHEN country = 'US' THEN 1 END) AS us
     FROM entries
     WHERE date >= date('now', '-364 days')`
  ).first();
  const ca = row.ca ?? 0;
  const us = row.us ?? 0;
  return Response.json({ ca, us, remaining: Math.max(0, 180 - us) });
}

async function handleEntries(env) {
  const { results } = await env.DB.prepare(
    `SELECT * FROM entries ORDER BY date DESC, id DESC`
  ).all();
  return Response.json({ entries: results });
}

async function handleLog(request, env, forceManual) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: 'Invalid JSON' }, { status: 400 }); }

  const { country, date } = body;
  const source = forceManual ? 'manual' : (['geofence', 'daily', 'manual'].includes(body.source) ? body.source : 'manual');

  if (!['CA', 'US'].includes(country)) return Response.json({ error: 'Invalid country. Use CA or US.' }, { status: 400 });

  // Accept ISO 8601 ("2026-05-07T09:00:00-04:00") or plain "2026-05-07"
  const entryDate = (date && /^\d{4}-\d{2}-\d{2}/.test(date))
    ? date.slice(0, 10)
    : new Date().toISOString().slice(0, 10);

  await env.DB.prepare(
    `INSERT OR IGNORE INTO entries (date, country, source, created_at)
     VALUES (?, ?, ?, datetime('now'))`
  ).bind(entryDate, country, source).run();

  return Response.json({ success: true });
}

async function handleDelete(id, env) {
  if (!id || isNaN(id)) return Response.json({ error: 'Invalid id' }, { status: 400 });
  await env.DB.prepare(`DELETE FROM entries WHERE id = ?`).bind(id).run();
  return Response.json({ success: true });
}

// ── Router ────────────────────────────────────────────────────────────────────

export default {
  async fetch(request, env) {
    const url    = new URL(request.url);
    const path   = url.pathname;
    const method = request.method;

    if (method === 'OPTIONS') return new Response(null, { status: 204 });

    // Dashboard — served without auth (login form handles it)
    if (path === '/' && method === 'GET') {
      return new Response(DASHBOARD_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }

    // All API routes require Bearer token
    const auth = request.headers.get('Authorization') ?? '';
    if (!auth.startsWith('Bearer ') || auth.slice(7) !== env.API_TOKEN) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (path === '/api/summary' && method === 'GET') return handleSummary(env);
    if (path === '/api/entries' && method === 'GET') return handleEntries(env);
    if (path === '/api/log'     && method === 'POST') return handleLog(request, env, false);
    if (path === '/api/manual'  && method === 'POST') return handleLog(request, env, true);

    const del = path.match(/^\/api\/entries\/(\d+)$/);
    if (del && method === 'DELETE') return handleDelete(parseInt(del[1]), env);

    return Response.json({ error: 'Not found' }, { status: 404 });
  }
};
