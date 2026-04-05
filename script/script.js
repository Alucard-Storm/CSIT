// --- Tab counts ---
function updateTabCounts() {
  ['sem3', 'sem4', 'sem5', 'sem6'].forEach(function (id) {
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
document.querySelector('[role="tablist"]').addEventListener('keydown', function (e) {
  var tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  var idx = tabs.indexOf(document.activeElement);
  if (idx === -1) return;
  var next = -1;
  if (e.key === 'ArrowRight' && idx < tabs.length - 1) next = idx + 1;
  else if (e.key === 'ArrowLeft' && idx > 0) next = idx - 1;
  if (next !== -1) { e.preventDefault(); tabs[next].focus(); tabs[next].click(); }
});

// Enter / Space to activate focused tab
document.querySelectorAll('[role="tab"]').forEach(function (tab) {
  tab.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tab.click(); }
  });
});

// --- Search (cross-tab) ---
document.getElementById('search').addEventListener('input', function () {
  var val = this.value.toLowerCase().trim();
  if (val === '') {
    document.querySelectorAll('.card-grid').forEach(g => {
      g.style.display = '';
      g.classList.remove('active');
    });
    document.getElementById(activeTab).classList.add('active');
    document.querySelectorAll('.tab').forEach(function (t) {
      var matches = t.getAttribute('aria-controls') === activeTab;
      t.classList.toggle('active', matches);
      t.setAttribute('aria-selected', matches ? 'true' : 'false');
    });
    document.querySelectorAll('.card').forEach(c => c.style.display = '');
    return;
  }
  document.querySelectorAll('.card-grid').forEach(g => g.style.display = 'flex');
  document.querySelectorAll('.card').forEach(function (card) {
    var text = card.dataset.name + ' ' + card.innerText.toLowerCase();
    card.style.display = text.includes(val) ? 'block' : 'none';
  });
});

// --- Dark Mode ---
function toggleDark() {
  document.body.classList.toggle('dark');
  var isDark = document.body.classList.contains('dark');
  localStorage.setItem('dark', isDark);
  var btn = document.getElementById('dark-btn');
  btn.textContent = isDark ? '☀️ Toggle' : '🌙 Toggle';
  btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

if (localStorage.getItem('dark') === 'true') {
  document.body.classList.add('dark');
  var btn = document.getElementById('dark-btn');
  if (btn) { btn.textContent = '☀️ Toggle'; btn.setAttribute('aria-label', 'Switch to light mode'); }
}

// --- GitHub API ---
const repos = [
  'CSIT_DSA',
  'CSIT_OOPM',
  'CSIT_JAVA',
  'CSIT_COA',
  'CSIT_DBMS',
  'CSIT_DotNet',
  'CSIT_Linux',
  'CSIT_Software-Engineering',
  'CSIT_Python',
  'CSIT_Android'
];

const username = 'Alucard-Storm';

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
          document.querySelectorAll('.meta.loading').forEach(function (m) {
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
        console.log('Error fetching repo:', repo);
        let key = repo.toLowerCase().replace('csit_', '');
        let errCard = document.querySelector(`[data-name^="${key}"]`);
        if (errCard) { let m = errCard.querySelector('.meta'); m.classList.remove('loading'); m.textContent = ''; }
        continue;
      }
    }

    let pushed = new Date(data.pushed_at);
    let now = new Date();
    let diffDays = (now - pushed) / (1000 * 60 * 60 * 24);

    let badge, cls;
    if (diffDays < 30)      { badge = 'Active';   cls = 'done';   }
    else if (diffDays < 90) { badge = 'Updating'; cls = 'update'; }
    else                    { badge = 'Stale';    cls = 'stale';  }

    let key = repo.toLowerCase().replace('csit_', '');
    let card = document.querySelector(`[data-name^="${key}"]`);
    if (card) {
      let meta = card.querySelector('.meta');
      meta.classList.remove('loading');
      meta.textContent = `⭐ ${data.stargazers_count} | 🍴 ${data.forks_count}`;
      meta.setAttribute('aria-label', `${data.stargazers_count} stars, ${data.forks_count} forks`);

      let h3 = card.querySelector('h3');
      h3.querySelectorAll('.badge').forEach(b => b.remove());
      let span = document.createElement('span');
      span.className = `badge ${cls}`;
      span.textContent = badge;
      h3.appendChild(span);
    }
  }
}

updateBadges();
updateTabCounts();
