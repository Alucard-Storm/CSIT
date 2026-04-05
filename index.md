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
  width: 60%;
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

</style>

<div class="container">

<div class="header">
  <h1>🎓 CSIT Lab Portal</h1>
</div>

<div class="controls">
  <input id="search" placeholder="🔍 Search subject...">
  <button onclick="toggleDark()">🌙 Toggle</button>
</div>

<div class="tabs">
  <div class="tab active" onclick="showTab(event, 'sem3')">Sem 3</div>
  <div class="tab" onclick="showTab(event, 'sem4')">Sem 4</div>
  <div class="tab" onclick="showTab(event, 'sem5')">Sem 5</div>
  <div class="tab" onclick="showTab(event, 'sem6')">Sem 6</div>
</div>

<!-- Semester 3 -->
<div id="sem3" class="card-grid active">
  <div class="card" data-name="dsa">
    <h3>🧮 DSA <span class="badge done">Done</span></h3>
    <p>Data Structures & Algorithms</p>
    <p class="meta"></p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_DSA">Open</a>
  </div>

  <div class="card" data-name="oopm">
    <h3>🏗️ OOPM <span class="badge done">Done</span></h3>
    <p>OOP Concepts & Programs</p>
    <p class="meta"></p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_OOPM">Open</a>
  </div>

  <div class="card" data-name="java">
    <h3>☕ Java <span class="badge update">Updating</span></h3>
    <p>Core Java</p>
    <p class="meta"></p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_JAVA">Open</a>
  </div>
</div>

<!-- Semester 4 -->
<div id="sem4" class="card-grid">
  <div class="card" data-name="coa">
    <h3>⚙️ COA</h3>
    <p>Computer Organization</p>
    <p class="meta"></p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_COA">Open</a>
  </div>

  <div class="card" data-name="dbms">
    <h3>🗄️ DBMS <span class="badge done">Done</span></h3>
    <p>SQL & Normalization</p>
    <p class="meta"></p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_DBMS">Open</a>
  </div>

  <div class="card" data-name="dotnet">
    <h3>🧱 DotNet</h3>
    <p>Windows Forms</p>
    <p class="meta"></p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_DotNet">Open</a>
  </div>
</div>

<!-- Semester 5 -->
<div id="sem5" class="card-grid">
  <div class="card" data-name="linux">
    <h3>🐧 Linux</h3>
    <p>Commands & Shell</p>
    <p class="meta"></p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_Linux">Open</a>
  </div>
</div>

<!-- Semester 6 -->
<div id="sem6" class="card-grid">
  <div class="card" data-name="software-engineering">
    <h3>🧠 Software Engg</h3>
    <p>SDLC & UML</p>
    <p class="meta"></p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_Software-Engineering">Open</a>
  </div>

  <div class="card" data-name="python">
    <h3>🐍 Python <span class="badge done">Done</span></h3>
    <p>Programs & File Handling</p>
    <p class="meta"></p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_Python">Open</a>
  </div>

  <div class="card" data-name="android">
    <h3>🤖 Android</h3>
    <p>UI & SQLite</p>
    <p class="meta"></p>
    <a class="btn" href="https://github.com/Alucard-Storm/CSIT_Android">Open</a>
  </div>
</div>

</div>

<script>
// Tabs
let activeTab = 'sem3';

function showTab(e, id) {
  activeTab = id;
  document.querySelectorAll('.card-grid').forEach(g => {
    g.classList.remove('active');
    g.style.display = '';
  });
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  e.target.classList.add('active');
  document.querySelectorAll('.card').forEach(c => c.style.display = '');
  document.getElementById('search').value = '';
}

// Search (cross-tab)
document.getElementById("search").addEventListener("input", function() {
  let val = this.value.toLowerCase().trim();
  if (val === '') {
    document.querySelectorAll('.card-grid').forEach(g => {
      g.style.display = '';
      g.classList.remove('active');
    });
    document.getElementById(activeTab).classList.add('active');
    document.querySelectorAll('.card').forEach(c => c.style.display = '');
    return;
  }
  document.querySelectorAll('.card-grid').forEach(g => g.style.display = 'flex');
  document.querySelectorAll(".card").forEach(card => {
    let text = card.dataset.name + " " + card.innerText.toLowerCase();
    card.style.display = text.includes(val) ? "block" : "none";
  });
});

// Dark Mode
function toggleDark() {
  document.body.classList.toggle("dark");
  localStorage.setItem("dark", document.body.classList.contains("dark"));
}

if(localStorage.getItem("dark") === "true"){
  document.body.classList.add("dark");
}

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
  document.querySelectorAll('.meta').forEach(m => m.innerText = 'Loading…');

  for (let repo of repos) {
    let cacheKey = `gh_${repo}`;
    let data;
    let cached = sessionStorage.getItem(cacheKey);

    if (cached) {
      data = JSON.parse(cached);
      if (!data.pushed_at) {
        sessionStorage.removeItem(cacheKey);
        continue;
      }
    } else {
      try {
        let res = await fetch(`https://api.github.com/repos/${username}/${repo}`);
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
        let errCard = document.querySelector(`[data-name="${repo.toLowerCase().replace("csit_","")}"]`);
        if (errCard) errCard.querySelector('.meta').innerText = '';
        continue;
      }
    }

    let pushed = new Date(data.pushed_at);
    let now = new Date();
    let diffDays = (now - pushed) / (1000 * 60 * 60 * 24);

    let badge = "";
    let cls = "";

    if (diffDays < 30) {
      badge = "Active";
      cls = "done";
    } else if (diffDays < 90) {
      badge = "Updating";
      cls = "update";
    } else {
      badge = "Stale";
      cls = "stale";
    }

    let card = document.querySelector(`[data-name="${repo.toLowerCase().replace("csit_","")}"]`);

    if (card) {
      card.querySelector(".meta").innerText =
        `⭐ ${data.stargazers_count} | 🍴 ${data.forks_count}`;

      let h3 = card.querySelector("h3");
      h3.querySelectorAll(".badge").forEach(b => b.remove());
      let span = document.createElement("span");
      span.className = `badge ${cls}`;
      span.innerText = badge;
      h3.appendChild(span);
    }
  }
}

updateBadges();
</script>