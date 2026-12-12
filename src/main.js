import './style.css';

const heroes = [
  { id:'ironman', name:'Iron Man', realName:'Tony Stark', universe:'Marvel', faction:'Avengers', role:'Armored Genius', color:'#ec3b35', accent:'#72d6ff', enemy:'Mandarin', partner:'War Machine', quote:'Proof that a brilliant mind can build a better future.', items:['Mark LXXXV Armor','Arc Reactor','J.A.R.V.I.S.'], ability:'JARVIS', type:'hero' },
  { id:'spiderman', name:'Spider-Man', realName:'Peter Parker', universe:'Marvel', faction:'Avengers', role:'Friendly Neighborhood Hero', color:'#d92d45', accent:'#58a9ff', enemy:'Green Goblin', partner:'Miles Morales', quote:'With great power comes great responsibility.', items:['Web-Shooters','Spider-Suit','Spider-Tracer'], ability:'Web Swing', type:'hero' },
  { id:'batman', name:'Batman', realName:'Bruce Wayne', universe:'DC', faction:'Justice League', role:'The Dark Knight', color:'#5d647a', accent:'#f1d45c', enemy:'Joker', partner:'Robin', quote:'The night is darkest just before the dawn.', items:['Batsuit','Batarang','Batmobile'], ability:'Stealth Mission', type:'hero' },
  { id:'superman', name:'Superman', realName:'Clark Kent', universe:'DC', faction:'Justice League', role:'Last Son of Krypton', color:'#356dc8', accent:'#f9d84a', enemy:'Lex Luthor', partner:'Lois Lane', quote:'Truth and hope are stronger than fear.', items:['Kryptonian Suit','Cape','Supermobile'], ability:'Flight', type:'hero' },
  { id:'wonderwoman', name:'Wonder Woman', realName:'Diana Prince', universe:'DC', faction:'Justice League', role:'Amazonian Warrior', color:'#bc2e3e', accent:'#dcae4f', enemy:'Ares', partner:'Steve Trevor', quote:'Love is the most powerful force in the world.', items:['Lasso of Truth','Bracelets','Sword'], ability:'Battle Arena', type:'hero' },
  { id:'blackpanther', name:'Black Panther', realName:'T’Challa', universe:'Marvel', faction:'Avengers', role:'King of Wakanda', color:'#4d39a8', accent:'#d4b4ff', enemy:'Killmonger', partner:'Shuri', quote:'Wakanda forever.', items:['Vibranium Suit','Claws','Royal Throne'], ability:'Vibranium Trial', type:'hero' },
  { id:'flash', name:'The Flash', realName:'Barry Allen', universe:'DC', faction:'Justice League', role:'The Fastest Man Alive', color:'#a72e27', accent:'#f5c63a', enemy:'Reverse-Flash', partner:'Kid Flash', quote:'Life is about moving forward at full speed.', items:['Flash Suit','Speed Force','Cosmic Treadmill'], ability:'Speed Run', type:'hero' },
  { id:'captainamerica', name:'Captain America', realName:'Steve Rogers', universe:'Marvel', faction:'Avengers', role:'The First Avenger', color:'#315fa9', accent:'#e8edf5', enemy:'Red Skull', partner:'Bucky Barnes', quote:'A person without fear is not a hero.', items:['Vibranium Shield','Uniform','Motorcycle'], ability:'Shield Toss', type:'hero' },
  { id:'thanos', name:'Thanos', realName:'Thanos', universe:'Marvel', faction:'Black Order', role:'The Mad Titan', color:'#4d3a87', accent:'#efc85c', enemy:'Avengers', partner:'Gamora', quote:'The hardest choices require the strongest wills.', items:['Infinity Gauntlet','Blade','Armor'], ability:'Gauntlet Test', type:'villain' },
  { id:'joker', name:'The Joker', realName:'Unknown', universe:'DC', faction:'Injustice League', role:'Agent of Chaos', color:'#8d8f35', accent:'#a33bd6', enemy:'Batman', partner:'Harley Quinn', quote:'Why so serious?', items:['Joy Buzzer','Playing Cards','Gag Gun'], ability:'Chaos Escape', type:'villain' },
  { id:'loki', name:'Loki', realName:'Loki Laufeyson', universe:'Marvel', faction:'Frost Giants', role:'God of Mischief', color:'#35753e', accent:'#e1c15a', enemy:'Thor', partner:'Sylvie', quote:'The throne is where I belong.', items:['Scepter','Daggers','Horned Helm'], ability:'Illusion Challenge', type:'villain' },
  { id:'lexluthor', name:'Lex Luthor', realName:'Lex Luthor', universe:'DC', faction:'Legion of Doom', role:'Genius Industrialist', color:'#38836e', accent:'#80b9ac', enemy:'Superman', partner:'Mercy Graves', quote:'Power does not wait for permission.', items:['Warsuit','LexCorp Tech','Kryptonite'], ability:'Warroom', type:'villain' },
];

let mode = 'hero';
let currentIndex = 0;
let detailOpen = false;
let currentLook = 'hero';
let searchOpen = false;

const app = document.querySelector('#app');

function filteredCharacters() {
  return heroes.filter(c => c.type === mode);
}

function modelMarkup(character, small = false) {
  const id = character.id;
  const lookClass = currentLook === 'civilian' ? 'civilian' : '';
  const cape = ['batman','superman','wonderwoman'].includes(id) ? '<div class="cape"></div>' : '';
  const mask = ['spiderman','batman','captainamerica','blackpanther','flash'].includes(id) ? '<div class="mask"><i></i><i></i></div>' : '';
  const helmet = ['ironman'].includes(id) ? '<div class="helmet-lines"></div>' : '';
  const webLines = id === 'spiderman' ? '<div class="web-lines"></div>' : '';
  return `
    <div class="model model-${id} ${lookClass} ${small ? 'model-small' : ''}" style="--hero:${character.color};--accent:${character.accent}">
      ${cape}
      <div class="halo"></div>
      ${webLines}
      <div class="torso">
        <div class="chest-emblem">${id === 'batman' ? '◆' : id === 'superman' ? 'S' : id === 'spiderman' ? '✦' : id === 'wonderwoman' ? 'W' : '✹'}</div>
      </div>
      <div class="head">${helmet}${mask}<div class="hair"></div><div class="face"><i></i><i></i></div></div>
      <div class="arm arm-left"><div class="hand"></div></div>
      <div class="arm arm-right"><div class="hand"></div></div>
      <div class="leg leg-left"></div>
      <div class="leg leg-right"></div>
      ${character.ability === 'JARVIS' ? '<div class="chest-ring"></div>' : ''}
    </div>`;
}

function render() {
  const chars = filteredCharacters();
  if (currentIndex >= chars.length) currentIndex = 0;
  const character = chars[currentIndex];

  app.innerHTML = `
    <main class="shell ${mode === 'villain' ? 'villain-shell' : ''}">
      <div class="ambient ambient-one"></div><div class="ambient ambient-two"></div>
      <header class="topbar">
        <button class="brand" aria-label="HeroVerse home">
          <span class="brand-mark"><i></i></span>
          <span>HERO<span>VERSE</span></span>
        </button>
        <nav class="main-tabs" aria-label="Character mode">
          <button class="tab ${mode === 'hero' ? 'active' : ''}" data-mode="hero">Heroes</button>
          <button class="tab ${mode === 'villain' ? 'active' : ''}" data-mode="villain">Villains</button>
        </nav>
        <button class="search-trigger" id="searchTrigger" aria-label="Search characters">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"></circle><path d="m16 16 4 4"></path></svg>
          <span>Search</span>
          <kbd>⌘ K</kbd>
        </button>
      </header>

      <section class="stage" aria-label="3D character carousel">
        <div class="stage-copy">
          <p class="eyebrow">${character.universe} // ${character.faction}</p>
          <h1>${character.name}</h1>
          <p class="subtitle">${character.role}</p>
        </div>

        <div class="carousel-wrap">
          <button class="nav-arrow nav-left" id="prevBtn" aria-label="Previous character">‹</button>
          <div class="carousel" id="carousel">
            ${chars.map((char, i) => {
              let diff = i - currentIndex;
              if (diff > chars.length / 2) diff -= chars.length;
              if (diff < -chars.length / 2) diff += chars.length;
              const visible = Math.abs(diff) <= 3;
              return `
                <button class="character-card ${i === currentIndex ? 'selected' : ''}" data-index="${i}" style="--offset:${diff};--cardColor:${char.color};${visible ? '' : 'opacity:0'}" aria-label="View ${char.name}">
                  ${modelMarkup(char, true)}
                  <span class="card-name">${char.name}</span>
                </button>`;
            }).join('')}
          </div>
          <button class="nav-arrow nav-right" id="nextBtn" aria-label="Next character">›</button>
        </div>

        <button class="main-character" id="openDetails" style="--hero:${character.color};--accent:${character.accent}" aria-label="Open ${character.name} profile">
          ${modelMarkup(character)}
          <span class="platform"></span>
          <span class="drag-label"><i></i> Drag to rotate</span>
        </button>

        <aside class="quick-panel">
          <div class="identity">
            <span class="identity-label">Identity</span>
            <strong>${character.realName}</strong>
          </div>
          <div class="stat-row"><span>Power</span><div class="meter"><i style="width:${character.id === 'batman' ? 78 : 92}%"></i></div></div>
          <div class="stat-row"><span>Intel</span><div class="meter"><i style="width:${character.id === 'joker' ? 88 : 84}%"></i></div></div>
          <button class="profile-btn" id="profileBtn">View profile <span>↗</span></button>
        </aside>
      </section>

      <footer class="bottombar">
        <div class="mode-switch">
          <button class="${currentLook === 'hero' ? 'active' : ''}" data-look="hero">${mode === 'hero' ? 'Hero' : 'Villain'} form</button>
          <button class="${currentLook === 'civilian' ? 'active' : ''}" data-look="civilian">${mode === 'hero' ? 'Civilian' : 'Alter ego'}</button>
        </div>
        <div class="character-count"><strong>${String(currentIndex + 1).padStart(2,'0')}</strong><span>/ ${String(chars.length).padStart(2,'0')}</span></div>
      </footer>

      ${detailOpen ? detailMarkup(character) : ''}
      ${searchOpen ? searchMarkup(chars) : ''}
    </main>`;

  bindEvents();
}

function detailMarkup(character) {
  return `
    <div class="overlay" id="detailOverlay">
      <article class="detail-panel">
        <button class="close-btn" id="closeDetail" aria-label="Close">×</button>
        <div class="detail-visual" style="--hero:${character.color};--accent:${character.accent}">
          ${modelMarkup(character)}
        </div>
        <div class="detail-content">
          <p class="eyebrow">${character.universe} // ${character.faction}</p>
          <h2>${character.name}</h2>
          <p class="detail-role">${character.realName} · ${character.role}</p>
          <blockquote>“${character.quote}”</blockquote>
          <div class="detail-grid">
            <div><span>Enemies</span><strong>${character.enemy}</strong></div>
            <div><span>Partners</span><strong>${character.partner}</strong></div>
          </div>
          <div class="items-section">
            <span>Signature gear</span>
            <div class="items-list">${character.items.map((item,i)=>`
              <button class="item-chip" style="--item:${i}">
                <i>${i === 0 ? '◇' : i === 1 ? '◉' : '✦'}</i>
                <b>${item}</b>
              </button>`).join('')}
            </div>
          </div>
          ${character.ability === 'JARVIS' ? jarvisMarkup() : `
            <button class="game-btn" id="gameBtn"><span>▶</span> Launch ${character.ability}</button>`}
        </div>
      </article>
    </div>`;
}

function jarvisMarkup() {
  return `
    <section class="jarvis-panel" id="jarvisPanel">
      <div class="jarvis-head"><span class="jarvis-orb"></span><div><strong>J.A.R.V.I.S.</strong><small>ONLINE · STARK SYSTEMS</small></div><b>•••</b></div>
      <div class="jarvis-message">Good evening, Mr. Stark. Which protocol shall we activate?</div>
      <div class="jarvis-actions">
        <button data-action="Armor status">Armor status</button>
        <button data-action="Run diagnostics">Run diagnostics</button>
        <button data-action="Find a mission">Find a mission</button>
      </div>
    </section>`;
}

function searchMarkup(chars) {
  return `
    <div class="search-modal" id="searchModal">
      <div class="search-box">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"></circle><path d="m16 16 4 4"></path></svg>
        <input id="characterSearch" type="search" placeholder="Search heroes or villains..." autocomplete="off" />
        <button id="closeSearch">ESC</button>
      </div>
      <div class="search-results" id="searchResults">
        ${chars.map((char) => `
          <button class="search-result" data-search-id="${char.id}">
            <span class="search-avatar" style="--hero:${char.color}">${char.name.charAt(0)}</span>
            <span><strong>${char.name}</strong><small>${char.realName} · ${char.universe}</small></span>
            <b>›</b>
          </button>`).join('')}
      </div>
    </div>`;
}

function bindEvents() {
  document.querySelectorAll('[data-mode]').forEach(btn => btn.addEventListener('click', () => {
    mode = btn.dataset.mode;
    currentIndex = 0;
    currentLook = 'hero';
    detailOpen = false;
    render();
  }));
  document.querySelectorAll('[data-look]').forEach(btn => btn.addEventListener('click', () => {
    currentLook = btn.dataset.look;
    render();
  }));
  document.querySelectorAll('[data-index]').forEach(card => card.addEventListener('click', () => {
    currentIndex = Number(card.dataset.index);
    detailOpen = false;
    render();
  }));
  document.querySelector('#prevBtn')?.addEventListener('click', () => move(-1));
  document.querySelector('#nextBtn')?.addEventListener('click', () => move(1));
  document.querySelector('#openDetails')?.addEventListener('click', () => { detailOpen = true; render(); });
  document.querySelector('#profileBtn')?.addEventListener('click', () => { detailOpen = true; render(); });
  document.querySelector('#searchTrigger')?.addEventListener('click', () => { searchOpen = true; render(); setTimeout(() => document.querySelector('#characterSearch')?.focus(), 0); });
  document.querySelector('#closeDetail')?.addEventListener('click', () => { detailOpen = false; render(); });
  document.querySelector('#closeSearch')?.addEventListener('click', () => { searchOpen = false; render(); });

  document.querySelectorAll('[data-search-id]').forEach(result => result.addEventListener('click', () => {
    const chars = filteredCharacters();
    currentIndex = chars.findIndex(c => c.id === result.dataset.searchId);
    searchOpen = false;
    render();
  }));
  document.querySelector('#characterSearch')?.addEventListener('input', (event) => {
    const q = event.target.value.toLowerCase();
    const chars = filteredCharacters().filter(c => `${c.name} ${c.realName} ${c.universe}`.toLowerCase().includes(q));
    document.querySelector('#searchResults').innerHTML = chars.length ? chars.map(char => `
      <button class="search-result" data-search-id="${char.id}">
        <span class="search-avatar" style="--hero:${char.color}">${char.name.charAt(0)}</span>
        <span><strong>${char.name}</strong><small>${char.realName} · ${char.universe}</small></span><b>›</b>
      </button>`).join('') : '<div class="no-results">No characters found</div>';
    document.querySelectorAll('[data-search-id]').forEach(result => result.addEventListener('click', () => {
      const all = filteredCharacters();
      currentIndex = all.findIndex(c => c.id === result.dataset.searchId);
      searchOpen = false;
      render();
    }));
  });

  document.querySelectorAll('.jarvis-actions button').forEach(btn => btn.addEventListener('click', () => {
    const message = document.querySelector('.jarvis-message');
    const responses = {
      'Armor status': 'All Mark systems are nominal. Arc reactor output: 96%.',
      'Run diagnostics': 'Diagnostics complete. Suit integrity: 100%. No anomalies detected.',
      'Find a mission': 'Three mission signals detected. Nearest threat: 8.2 kilometers.'
    };
    message.textContent = responses[btn.dataset.action];
  }));
  document.querySelector('#gameBtn')?.addEventListener('click', () => launchGame(filteredCharacters()[currentIndex]));

  document.addEventListener('keydown', handleKeydown);
  enableWheel();
  enableDrag();
}

function move(direction) {
  const chars = filteredCharacters();
  currentIndex = (currentIndex + direction + chars.length) % chars.length;
  render();
}

function handleKeydown(event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchOpen = true;
    render();
    setTimeout(() => document.querySelector('#characterSearch')?.focus(), 0);
  }
  if (event.key === 'Escape') {
    if (searchOpen) { searchOpen = false; render(); }
    else if (detailOpen) { detailOpen = false; render(); }
  }
  if (!detailOpen && !searchOpen && event.key === 'ArrowLeft') move(-1);
  if (!detailOpen && !searchOpen && event.key === 'ArrowRight') move(1);
}

function enableWheel() {
  const stage = document.querySelector('.stage');
  let timeout;
  stage?.addEventListener('wheel', (event) => {
    if (Math.abs(event.deltaY) < 10) return;
    clearTimeout(timeout);
    timeout = setTimeout(() => move(event.deltaY > 0 ? 1 : -1), 80);
  }, { passive:true });
}

function enableDrag() {
  const model = document.querySelector('.main-character');
  if (!model) return;
  let startX = 0;
  model.addEventListener('pointerdown', event => { startX = event.clientX; model.setPointerCapture(event.pointerId); });
  model.addEventListener('pointerup', event => {
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 40) move(delta > 0 ? -1 : 1);
  });
}

function launchGame(character) {
  const game = document.createElement('div');
  game.className = 'game-modal';
  game.innerHTML = `
    <div class="game-panel">
      <button class="close-btn" id="closeGame">×</button>
      <p class="eyebrow">${character.universe} // Training Protocol</p>
      <h2>${character.ability}</h2>
      <div class="mini-game" id="miniGame">
        <div class="game-grid"></div>
        <button class="target" id="target" aria-label="Hit target"></button>
        <div class="game-hud"><span>Targets <b id="score">0</b></span><span>Time <b id="timer">20</b></span></div>
      </div>
    </div>`;
  app.appendChild(game);
  let score = 0;
  let time = 20;
  const target = game.querySelector('#target');
  const scoreEl = game.querySelector('#score');
  const timerEl = game.querySelector('#timer');
  const moveTarget = () => {
    target.style.left = `${12 + Math.random() * 76}%`;
    target.style.top = `${18 + Math.random() * 64}%`;
  };
  target.addEventListener('click', () => { score++; scoreEl.textContent = score; moveTarget(); });
  game.querySelector('#closeGame').addEventListener('click', () => game.remove());
  const interval = setInterval(() => {
    time--;
    timerEl.textContent = time;
    if (time <= 0) {
      clearInterval(interval);
      target.disabled = true;
      timerEl.textContent = 'DONE';
    }
  }, 1000);
  moveTarget();
}

render();
