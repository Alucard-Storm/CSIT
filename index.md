---
layout: default
title: CSIT Lab Manuals
---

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

<script src="{{ '/script/script.js' | relative_url }}"></script>
