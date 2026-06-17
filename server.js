const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>CodeAlpha CI/CD Pipeline</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css"/>
  <style>
    *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
    :root {
      --bg: #0d1117;
      --bg2: #161b22;
      --bg3: #21262d;
      --border: #30363d;
      --text: #e6edf3;
      --text2: #8b949e;
      --text3: #484f58;
      --green: #3fb950;
      --green-bg: #1a2f1a;
      --blue: #58a6ff;
      --blue-bg: #121d2f;
      --mono: 'Cascadia Code', 'Fira Code', monospace;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      padding: 2rem 1.5rem;
    }
    .wrap { max-width: 900px; margin: 0 auto; }

    /* ── Header ── */
    .header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 2rem;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      background: var(--bg3);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 4px 14px;
      font-size: 12px;
      color: var(--text2);
      margin-bottom: 10px;
    }
    .dot { width:7px; height:7px; border-radius:50%; background:var(--green); display:inline-block; }
    h1 { font-size: 1.8rem; font-weight: 600; color: var(--text); }
    .subtitle { font-size: 14px; color: var(--text2); margin-top: 4px; }
    .meta { text-align: right; font-size: 12px; color: var(--text3); line-height: 1.8; }

    /* ── Metric cards ── */
    .metrics {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: 10px;
      margin-bottom: 2rem;
    }
    .metric {
      background: var(--bg2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1rem;
    }
    .metric-label { font-size: 12px; color: var(--text2); margin-bottom: 6px; }
    .metric-value { font-size: 1.5rem; font-weight: 600; color: var(--text); }
    .metric-value.green { color: var(--green); }

    /* ── Card ── */
    .card {
      background: var(--bg2);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.25rem;
      margin-bottom: 1.25rem;
    }
    .card-title {
      font-size: 11px;
      font-weight: 600;
      color: var(--text2);
      text-transform: uppercase;
      letter-spacing: 0.8px;
      margin-bottom: 1.1rem;
    }

    /* ── Stage grid ── */
    .stages {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 10px;
    }
    .stage {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px;
      transition: border-color 0.2s;
    }
    .stage:hover { border-color: #58a6ff44; }
    .stage-top { display:flex; align-items:center; gap:8px; margin-bottom:10px; }
    .check-circle {
      width: 28px; height: 28px; border-radius: 50%;
      background: var(--green-bg);
      display: flex; align-items: center; justify-content: center;
      color: var(--green); font-size: 14px; flex-shrink:0;
    }
    .badge-green {
      font-size: 11px; font-weight: 500;
      color: var(--green); background: var(--green-bg);
      padding: 2px 8px; border-radius: 10px;
    }
    .stage-name { font-size: 14px; font-weight: 600; margin-bottom: 2px; }
    .stage-desc { font-size: 12px; color: var(--text2); }
    .stage-time { font-size: 11px; color: var(--text3); margin-top: 8px; }

    /* ── Two-col grid ── */
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 1.25rem; }
    @media(max-width:580px){ .two-col { grid-template-columns:1fr; } }

    /* ── Resource row ── */
    .res-row { display:flex; align-items:center; justify-content:space-between; gap:8px; }
    .res-info { display:flex; align-items:center; gap:10px; }
    .res-icon { font-size:18px; color:var(--blue); }
    .res-name { font-size:13px; font-weight:500; }
    .res-sub { font-size:11px; color:var(--text3); margin-top:1px; }
    .divider { height:1px; background:var(--border); margin: 10px 0; }
    .badge-green-sm {
      font-size:11px; color:var(--green); background:var(--green-bg);
      padding:2px 8px; border-radius:10px; white-space:nowrap;
    }

    /* ── Commit row ── */
    .commit-row { display:flex; align-items:flex-start; gap:10px; }
    .avatar {
      width:28px; height:28px; border-radius:50%;
      background:var(--blue-bg); border:1px solid var(--blue);
      display:flex; align-items:center; justify-content:center;
      font-size:10px; font-weight:600; color:var(--blue); flex-shrink:0;
    }
    .commit-msg { font-size:13px; font-weight:500; }
    .commit-meta { font-size:11px; color:var(--text3); margin-top:2px; }

    /* ── Log ── */
    .log {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 14px 16px;
      font-family: var(--mono);
      font-size: 12px;
      line-height: 2;
      color: var(--text2);
    }
    .log-ok { color: var(--green); }
    .log-dim { color: var(--text3); }

    /* ── Footer ── */
    .footer {
      text-align:center;
      font-size:12px;
      color:var(--text3);
      margin-top:2rem;
      padding-top:1.5rem;
      border-top:1px solid var(--border);
    }
  </style>
</head>
<body>
<div class="wrap">

  <div class="header">
    <div>
      <div class="pill"><span class="dot"></span> Pipeline active</div>
      <h1>CI/CD Pipeline</h1>
      <p class="subtitle">Azure Pipelines &nbsp;·&nbsp; Azure Container Registry &nbsp;·&nbsp; App Service</p>
    </div>
    <div class="meta">
      U. Maheesh Varma<br>
      2303A52163<br>
      CodeAlpha DevOps — Task 1
    </div>
  </div>

  <div class="metrics">
    <div class="metric">
      <div class="metric-label">Build</div>
      <div class="metric-value green">#42</div>
    </div>
    <div class="metric">
      <div class="metric-label">Duration</div>
      <div class="metric-value">3m 12s</div>
    </div>
    <div class="metric">
      <div class="metric-label">Image size</div>
      <div class="metric-value">128 MB</div>
    </div>
    <div class="metric">
      <div class="metric-label">Status</div>
      <div class="metric-value green">Live</div>
    </div>
  </div>

  <div class="card">
    <div class="card-title">Pipeline stages</div>
    <div class="stages">
      <div class="stage">
        <div class="stage-top">
          <div class="check-circle"><i class="ti ti-check"></i></div>
          <span class="badge-green">passed</span>
        </div>
        <div class="stage-name">Stage 1</div>
        <div class="stage-desc">Build &amp; test</div>
        <div class="stage-time"><i class="ti ti-clock"></i> 48s</div>
      </div>
      <div class="stage">
        <div class="stage-top">
          <div class="check-circle"><i class="ti ti-check"></i></div>
          <span class="badge-green">passed</span>
        </div>
        <div class="stage-name">Stage 2</div>
        <div class="stage-desc">Docker → ACR</div>
        <div class="stage-time"><i class="ti ti-clock"></i> 1m 22s</div>
      </div>
      <div class="stage">
        <div class="stage-top">
          <div class="check-circle"><i class="ti ti-check"></i></div>
          <span class="badge-green">passed</span>
        </div>
        <div class="stage-name">Stage 3</div>
        <div class="stage-desc">Deploy to Azure</div>
        <div class="stage-time"><i class="ti ti-clock"></i> 55s</div>
      </div>
      <div class="stage">
        <div class="stage-top">
          <div class="check-circle"><i class="ti ti-check"></i></div>
          <span class="badge-green">passed</span>
        </div>
        <div class="stage-name">Stage 4</div>
        <div class="stage-desc">Monitor</div>
        <div class="stage-time"><i class="ti ti-clock"></i> 7s</div>
      </div>
    </div>
  </div>

  <div class="two-col">
    <div class="card">
      <div class="card-title">Azure resources</div>
      <div class="res-row">
        <div class="res-info">
          <i class="ti ti-brand-azure res-icon"></i>
          <div>
            <div class="res-name">Container Registry</div>
            <div class="res-sub">codealphacr.azurecr.io</div>
          </div>
        </div>
        <span class="badge-green-sm">active</span>
      </div>
      <div class="divider"></div>
      <div class="res-row">
        <div class="res-info">
          <i class="ti ti-cloud res-icon"></i>
          <div>
            <div class="res-name">App Service</div>
            <div class="res-sub">codealpha-cicd.azurewebsites.net</div>
          </div>
        </div>
        <span class="badge-green-sm">running</span>
      </div>
      <div class="divider"></div>
      <div class="res-row">
        <div class="res-info">
          <i class="ti ti-server res-icon"></i>
          <div>
            <div class="res-name">Resource Group</div>
            <div class="res-sub">codealpha-rg · East US</div>
          </div>
        </div>
        <span class="badge-green-sm">active</span>
      </div>
    </div>

    <div class="card">
      <div class="card-title">Recent commits</div>
      <div class="commit-row">
        <div class="avatar">MV</div>
        <div>
          <div class="commit-msg">add pipeline stages</div>
          <div class="commit-meta">2 hours ago · main</div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="commit-row">
        <div class="avatar">MV</div>
        <div>
          <div class="commit-msg">add Dockerfile + ACR config</div>
          <div class="commit-meta">5 hours ago · main</div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="commit-row">
        <div class="avatar">MV</div>
        <div>
          <div class="commit-msg">first commit</div>
          <div class="commit-meta">yesterday · main</div>
        </div>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-title">Health check log</div>
    <div class="log">
      <span class="log-ok">✓</span> Stage 1 — npm install &amp; test passed (48s)<br>
      <span class="log-ok">✓</span> Stage 2 — Docker image pushed to ACR (1m 22s)<br>
      <span class="log-ok">✓</span> Stage 3 — Deployed to codealpha-cicd.azurewebsites.net (55s)<br>
      <span class="log-ok">✓</span> Stage 4 — HTTP Status: 200 OK (7s)<br>
      <span class="log-dim">────────────────────────────────────────</span><br>
      <span class="log-ok">✓</span> Pipeline #42 completed in 3m 12s
    </div>
  </div>

  <div class="footer">
    CodeAlpha DevOps Internship — Task 1 &nbsp;·&nbsp; U. Maheesh Varma &nbsp;·&nbsp; 2303A52163
  </div>

</div>
</body>
</html>`);
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    app: "CodeAlpha CI/CD Pipeline",
    intern: "U. Maheesh Varma",
    enrollment: "2303A52163",
    build: process.env.BUILD_ID || "local"
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
