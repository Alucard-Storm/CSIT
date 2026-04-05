---
layout: default
title: CSIT Lab Manuals
---

<style>
:root {
  --bg: #ffffff;
  --text: #222;
  --card: #ffffff;
  --border: #e0e0e0;
  --accent: #4CAF50;
}

body.dark {
  --bg: #121212;
  --text: #e0e0e0;
  --card: #1e1e1e;
  --border: #333;
}

body {
  background: var(--bg);
  color: var(--text);
  transition: background-color 0.3s, color 0.3s;
}

.container {
  max-width: 1100px;
  margin: auto;
  padding: 10px;
}

.header {
  text-align: center;
  margin-bottom: 20px;
}

.controls {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

input {
  padding: 8px;
  flex: 1;
  min-width: 0;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--text);
}

button {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background: var(--accent);
  color: white;
}

.tabs {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.tab {
  padding: 6px 12px;
  border-radius: 20px;
  border: 1px solid var(--border);
  cursor: pointer;
}

.tab.active {
  background: var(--accent);
  color: white;
}

.card-grid {
  display: none;
  flex-wrap: wrap;
  gap: 20px;
}

.card-grid.active {
  display: flex;
}

.card {
  flex: 1 1 250px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 15px;
  transition: 0.2s;
  box-shadow: 0 2px 8px rgba(0,0,0,0.07);
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 20px rgba(0,0,0,0.13);
}

.badge {
  font-size: 11px;
  padding: 3px 6px;
  border-radius: 6px;
  margin-left: 5px;
}

.done { background: #4CAF50; color: white; }
.update { background: #FF9800; color: white; }

a.btn {
  display: inline-block;
  margin-top: 10px;
  padding: 6px 12px;
  border-radius: 6px;
  text-decoration: none;
  background: var(--accent);
  color: white;
}

.stale { background: #f44336; color: white; }

.card:focus {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.tab-count {
  font-size: 10px;
  background: rgba(0,0,0,0.15);
  border-radius: 10px;
  padding: 1px 5px;
  margin-left: 4px;
  vertical-align: middle;
}

.tab.active .tab-count {
  background: rgba(255,255,255,0.3);
}

@keyframes shimmer {
  0%   { opacity: 0.4; }
  50%  { opacity: 1;   }
  100% { opacity: 0.4; }
}

.meta.loading {
  animation: shimmer 1.2s ease-in-out infinite;
  color: var(--border);
}

</style>

<div class="container">

<div class="header">
  <h1>🎓 CSIT Lab Portal</h1>
</div>

<div class="controls">
  <input id="search" placeholder="🔍 Search subject..." aria-label="Search subjects">
  <button id="dark-btn" onclick="toggleDark()" aria-label="Switch to dark mode">🌙 Toggle</button>
</div>

<div class="tabs" role="tablist" aria-label="Semester tabs">
  <div class="tab active" role="tab" aria-selected="true" aria-controls="sem3" tabindex="0" onclick="showTab(event, 'sem3')">Sem 3 <span class="tab-count" id="cnt-sem3"></span></div>
  <div class="tab" role="tab" aria-selected="false" aria-controls="sem4" tabindex="-1" onclick="showTab(event, 'sem4')">Sem 4 <span class="tab-count" id="cnt-sem4"></span></div>
  <div class="tab" role="tab" aria-selected="false" aria-controls="sem5" tabindex="-1" onclick="showTab(event, 'sem5')">Sem 5 <span class="tab-count" id="cnt-sem5"></span></div>
  <div class="tab" role="tab" aria-selected="false" aria-controls="sem6" tabindex="-1" onclick="showTab(event, 'sem6')">Sem 6 <span class="tab-count" id="cnt-sem6"></span></div>
</div>

<!-- Semester 3 -->
<div id="sem3" class="card-grid active" role="tabpanel" aria-label="Semester 3">
  <div class="card" data-name="dsa data structures algorithms" tabindex="0">
    <h3>🧮 DSA <span class="badge done">Done</span></h3>
    <p>Data Structures & Algorithms</p>
    <p class="meta loading" aria-live="polite">Loading…</p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_DSA" aria-label="Open CSIT DSA repository">Open</a>
  </div>

  <div class="card" data-name="oopm oop object oriented programming methods" tabindex="0">
    <h3>🏗️ OOPM <span class="badge done">Done</span></h3>
    <p>OOP Concepts & Programs</p>
    <p class="meta loading" aria-live="polite">Loading…</p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_OOPM" aria-label="Open CSIT OOPM repository">Open</a>
  </div>

  <div class="card" data-name="java core java" tabindex="0">
    <h3>☕ Java <span class="badge update">Updating</span></h3>
    <p>Core Java</p>
    <p class="meta loading" aria-live="polite">Loading…</p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_JAVA" aria-label="Open CSIT Java repository">Open</a>
  </div>
</div>

<!-- Semester 4 -->
<div id="sem4" class="card-grid" role="tabpanel" aria-label="Semester 4">
  <div class="card" data-name="coa computer organization architecture" tabindex="0">
    <h3>⚙️ COA</h3>
    <p>Computer Organization</p>
    <p class="meta loading" aria-live="polite">Loading…</p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_COA" aria-label="Open CSIT COA repository">Open</a>
  </div>

  <div class="card" data-name="dbms database management sql normalization" tabindex="0">
    <h3>🗄️ DBMS <span class="badge done">Done</span></h3>
    <p>SQL & Normalization</p>
    <p class="meta loading" aria-live="polite">Loading…</p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_DBMS" aria-label="Open CSIT DBMS repository">Open</a>
  </div>

  <div class="card" data-name="dotnet dot net windows forms csharp" tabindex="0">
    <h3>🧱 DotNet</h3>
    <p>Windows Forms</p>
    <p class="meta loading" aria-live="polite">Loading…</p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_DotNet" aria-label="Open CSIT DotNet repository">Open</a>
  </div>
</div>

<!-- Semester 5 -->
<div id="sem5" class="card-grid" role="tabpanel" aria-label="Semester 5">
  <div class="card" data-name="linux commands shell scripting" tabindex="0">
    <h3>🐧 Linux</h3>
    <p>Commands & Shell</p>
    <p class="meta loading" aria-live="polite">Loading…</p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_Linux" aria-label="Open CSIT Linux repository">Open</a>
  </div>
</div>

<!-- Semester 6 -->
<div id="sem6" class="card-grid" role="tabpanel" aria-label="Semester 6">
  <div class="card" data-name="software-engineering software engineering sdlc uml" tabindex="0">
    <h3>🧠 Software Engg</h3>
    <p>SDLC & UML</p>
    <p class="meta loading" aria-live="polite">Loading…</p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_Software-Engineering" aria-label="Open CSIT Software Engineering repository">Open</a>
  </div>

  <div class="card" data-name="python programs file handling" tabindex="0">
    <h3>🐍 Python <span class="badge done">Done</span></h3>
    <p>Programs & File Handling</p>
    <p class="meta loading" aria-live="polite">Loading…</p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_Python" aria-label="Open CSIT Python repository">Open</a>
  </div>

  <div class="card" data-name="android ui sqlite mobile" tabindex="0">
    <h3>🤖 Android</h3>
    <p>UI & SQLite</p>
    <p class="meta loading" aria-live="polite">Loading…</p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_Android" aria-label="Open CSIT Android repository">Open</a>
  </div>
</div>

</div>

<script>
// --- Tab counts ---
function updateTabCounts() {
  ['sem3', 'sem4', 'sem5', 'sem6'].forEach(function(id) {
    var total = document.querySelectorAll('#' + id + ' .card').length;
    var el = document.getElementById('cnt-' + id);
    if (el) el.textContent = total;
  });
}

// --- Tabs ---
let activeTab = 'sem3';

function showTab(e, id) {
  activeTab = id;
  document.querySelectorAll('.card-grid').forEach(g => {
    g.classList.remove('active');
    g.style.display = '';
  });
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.remove('active');
    t.setAttribute('aria-selected', 'false');
    t.setAttribute('tabindex', '-1');
  });
  var tab = e.target.closest ? e.target.closest('.tab') : e.target;
  tab.classList.add('active');
  tab.setAttribute('aria-selected', 'true');
  tab.setAttribute('tabindex', '0');
  document.querySelectorAll('.card').forEach(c => c.style.display = '');
  document.getElementById('search').value = '';
}

// Arrow-key navigation between tabs
document.querySelector('[role="tablist"]').addEventListener('keydown', function(e) {
  var tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  var idx = tabs.indexOf(document.activeElement);
  if (idx === -1) return;
  var next = -1;
  if (e.key === 'ArrowRight' && idx < tabs.length - 1) next = idx + 1;
  else if (e.key === 'ArrowLeft' && idx > 0) next = idx - 1;
  if (next !== -1) { e.preventDefault(); tabs[next].focus(); tabs[next].click(); }
});

// Enter / Space to activate focused tab
document.querySelectorAll('[role="tab"]').forEach(function(tab) {
  tab.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tab.click(); }
  });
});

// --- Search (cross-tab) ---
document.getElementById("search").addEventListener("input", function() {
  var val = this.value.toLowerCase().trim();
  if (val === '') {
    document.querySelectorAll('.card-grid').forEach(g => {
      g.style.display = '';
      g.classList.remove('active');
    });
    document.getElementById(activeTab).classList.add('active');
    // Re-sync tab button highlight after clearing search
    document.querySelectorAll('.tab').forEach(function(t) {
      var matches = t.getAttribute('aria-controls') === activeTab;
      t.classList.toggle('active', matches);
      t.setAttribute('aria-selected', matches ? 'true' : 'false');
    });
    document.querySelectorAll('.card').forEach(c => c.style.display = '');
    return;
  }
  document.querySelectorAll('.card-grid').forEach(g => g.style.display = 'flex');
  document.querySelectorAll(".card").forEach(function(card) {
    var text = card.dataset.name + " " + card.innerText.toLowerCase();
    card.style.display = text.includes(val) ? "block" : "none";
  });
});

// --- Dark Mode ---
function toggleDark() {
  document.body.classList.toggle("dark");
  var isDark = document.body.classList.contains("dark");
  localStorage.setItem("dark", isDark);
  var btn = document.getElementById('dark-btn');
  btn.textContent = isDark ? '☀️ Toggle' : '🌙 Toggle';
  btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

if (localStorage.getItem("dark") === "true") {
  document.body.classList.add("dark");
  var btn = document.getElementById('dark-btn');
  if (btn) { btn.textContent = '☀️ Toggle'; btn.setAttribute('aria-label', 'Switch to light mode'); }
}

// --- GitHub API ---
const repos = [
  "CSIT_DSA",
  "CSIT_OOPM",
  "CSIT_JAVA",
  "CSIT_COA",
  "CSIT_DBMS",
  "CSIT_DotNet",
  "CSIT_Linux",
  "CSIT_Software-Engineering",
  "CSIT_Python",
  "CSIT_Android"
];

const username = "Alucard-Storm";

async function updateBadges() {
  for (let repo of repos) {
    let cacheKey = `gh_${repo}`;
    let data;
    let cached = sessionStorage.getItem(cacheKey);

    if (cached) {
      data = JSON.parse(cached);
      if (!data.pushed_at) { sessionStorage.removeItem(cacheKey); continue; }
    } else {
      try {
        let res = await fetch(`https://api.github.com/repos/${username}/${repo}`);
        if (res.status === 403 || res.status === 429) {
          // Rate limited — show warning on all still-loading cards
          document.querySelectorAll('.meta.loading').forEach(function(m) {
            m.classList.remove('loading');
            m.textContent = '⚠ Rate limited';
          });
          return;
        }
        data = await res.json();
        if (data.pushed_at) {
          sessionStorage.setItem(cacheKey, JSON.stringify({
            pushed_at: data.pushed_at,
            stargazers_count: data.stargazers_count,
            forks_count: data.forks_count
          }));
        }
      } catch (e) {
        console.log("Error fetching repo:", repo);
        let key = repo.toLowerCase().replace("csit_", "");
        let errCard = document.querySelector(`[data-name^="${key}"]`);
        if (errCard) { let m = errCard.querySelector('.meta'); m.classList.remove('loading'); m.textContent = ''; }
        continue;
      }
    }

    let pushed = new Date(data.pushed_at);
    let now = new Date();
    let diffDays = (now - pushed) / (1000 * 60 * 60 * 24);

    let badge, cls;
    if (diffDays < 30)      { badge = "Active";   cls = "done";   }
    else if (diffDays < 90) { badge = "Updating"; cls = "update"; }
    else                    { badge = "Stale";    cls = "stale";  }

    let key = repo.toLowerCase().replace("csit_", "");
    let card = document.querySelector(`[data-name^="${key}"]`);
    if (card) {
      let meta = card.querySelector(".meta");
      meta.classList.remove('loading');
      meta.textContent = `⭐ ${data.stargazers_count} | 🍴 ${data.forks_count}`;
      meta.setAttribute('aria-label', `${data.stargazers_count} stars, ${data.forks_count} forks`);

      let h3 = card.querySelector("h3");
      h3.querySelectorAll(".badge").forEach(b => b.remove());
      let span = document.createElement("span");
      span.className = `badge ${cls}`;
      span.textContent = badge;
      h3.appendChild(span);
    }
  }
}

updateBadges();
updateTabCounts();
</script>