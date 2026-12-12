(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const u of n.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(i){if(i.ep)return;i.ep=!0;const n=t(i);fetch(i.href,n)}})();const g=[{id:"ironman",name:"Iron Man",realName:"Tony Stark",universe:"Marvel",faction:"Avengers",role:"Armored Genius",color:"#ec3b35",accent:"#72d6ff",enemy:"Mandarin",partner:"War Machine",quote:"Proof that a brilliant mind can build a better future.",items:["Mark LXXXV Armor","Arc Reactor","J.A.R.V.I.S."],ability:"JARVIS",type:"hero"},{id:"spiderman",name:"Spider-Man",realName:"Peter Parker",universe:"Marvel",faction:"Avengers",role:"Friendly Neighborhood Hero",color:"#d92d45",accent:"#58a9ff",enemy:"Green Goblin",partner:"Miles Morales",quote:"With great power comes great responsibility.",items:["Web-Shooters","Spider-Suit","Spider-Tracer"],ability:"Web Swing",type:"hero"},{id:"batman",name:"Batman",realName:"Bruce Wayne",universe:"DC",faction:"Justice League",role:"The Dark Knight",color:"#5d647a",accent:"#f1d45c",enemy:"Joker",partner:"Robin",quote:"The night is darkest just before the dawn.",items:["Batsuit","Batarang","Batmobile"],ability:"Stealth Mission",type:"hero"},{id:"superman",name:"Superman",realName:"Clark Kent",universe:"DC",faction:"Justice League",role:"Last Son of Krypton",color:"#356dc8",accent:"#f9d84a",enemy:"Lex Luthor",partner:"Lois Lane",quote:"Truth and hope are stronger than fear.",items:["Kryptonian Suit","Cape","Supermobile"],ability:"Flight",type:"hero"},{id:"wonderwoman",name:"Wonder Woman",realName:"Diana Prince",universe:"DC",faction:"Justice League",role:"Amazonian Warrior",color:"#bc2e3e",accent:"#dcae4f",enemy:"Ares",partner:"Steve Trevor",quote:"Love is the most powerful force in the world.",items:["Lasso of Truth","Bracelets","Sword"],ability:"Battle Arena",type:"hero"},{id:"blackpanther",name:"Black Panther",realName:"T’Challa",universe:"Marvel",faction:"Avengers",role:"King of Wakanda",color:"#4d39a8",accent:"#d4b4ff",enemy:"Killmonger",partner:"Shuri",quote:"Wakanda forever.",items:["Vibranium Suit","Claws","Royal Throne"],ability:"Vibranium Trial",type:"hero"},{id:"flash",name:"The Flash",realName:"Barry Allen",universe:"DC",faction:"Justice League",role:"The Fastest Man Alive",color:"#a72e27",accent:"#f5c63a",enemy:"Reverse-Flash",partner:"Kid Flash",quote:"Life is about moving forward at full speed.",items:["Flash Suit","Speed Force","Cosmic Treadmill"],ability:"Speed Run",type:"hero"},{id:"captainamerica",name:"Captain America",realName:"Steve Rogers",universe:"Marvel",faction:"Avengers",role:"The First Avenger",color:"#315fa9",accent:"#e8edf5",enemy:"Red Skull",partner:"Bucky Barnes",quote:"A person without fear is not a hero.",items:["Vibranium Shield","Uniform","Motorcycle"],ability:"Shield Toss",type:"hero"},{id:"thanos",name:"Thanos",realName:"Thanos",universe:"Marvel",faction:"Black Order",role:"The Mad Titan",color:"#4d3a87",accent:"#efc85c",enemy:"Avengers",partner:"Gamora",quote:"The hardest choices require the strongest wills.",items:["Infinity Gauntlet","Blade","Armor"],ability:"Gauntlet Test",type:"villain"},{id:"joker",name:"The Joker",realName:"Unknown",universe:"DC",faction:"Injustice League",role:"Agent of Chaos",color:"#8d8f35",accent:"#a33bd6",enemy:"Batman",partner:"Harley Quinn",quote:"Why so serious?",items:["Joy Buzzer","Playing Cards","Gag Gun"],ability:"Chaos Escape",type:"villain"},{id:"loki",name:"Loki",realName:"Loki Laufeyson",universe:"Marvel",faction:"Frost Giants",role:"God of Mischief",color:"#35753e",accent:"#e1c15a",enemy:"Thor",partner:"Sylvie",quote:"The throne is where I belong.",items:["Scepter","Daggers","Horned Helm"],ability:"Illusion Challenge",type:"villain"},{id:"lexluthor",name:"Lex Luthor",realName:"Lex Luthor",universe:"DC",faction:"Legion of Doom",role:"Genius Industrialist",color:"#38836e",accent:"#80b9ac",enemy:"Superman",partner:"Mercy Graves",quote:"Power does not wait for permission.",items:["Warsuit","LexCorp Tech","Kryptonite"],ability:"Warroom",type:"villain"}];let d="hero",o=0,l=!1,p="hero",c=!1;const b=document.querySelector("#app");function m(){return g.filter(e=>e.type===d)}function h(e,a=!1){const t=e.id;return`
    <div class="model model-${t} ${p==="civilian"?"civilian":""} ${a?"model-small":""}" style="--hero:${e.color};--accent:${e.accent}">
      <div class="halo"></div>
      <div class="torso">
        <div class="chest-emblem">${t==="batman"?"◆":t==="superman"?"S":t==="spiderman"?"✦":t==="wonderwoman"?"W":"✹"}</div>
      </div>
      <div class="head"><div class="hair"></div><div class="face"><i></i><i></i></div></div>
      <div class="arm arm-left"><div class="hand"></div></div>
      <div class="arm arm-right"><div class="hand"></div></div>
      <div class="leg leg-left"></div>
      <div class="leg leg-right"></div>
      ${e.ability==="JARVIS"?'<div class="chest-ring"></div>':""}
    </div>`}function s(){const e=m();o>=e.length&&(o=0);const a=e[o];b.innerHTML=`
    <main class="shell ${d==="villain"?"villain-shell":""}">
      <div class="ambient ambient-one"></div><div class="ambient ambient-two"></div>
      <header class="topbar">
        <button class="brand" aria-label="HeroVerse home">
          <span class="brand-mark"><i></i></span>
          <span>HERO<span>VERSE</span></span>
        </button>
        <nav class="main-tabs" aria-label="Character mode">
          <button class="tab ${d==="hero"?"active":""}" data-mode="hero">Heroes</button>
          <button class="tab ${d==="villain"?"active":""}" data-mode="villain">Villains</button>
        </nav>
        <button class="search-trigger" id="searchTrigger" aria-label="Search characters">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"></circle><path d="m16 16 4 4"></path></svg>
          <span>Search</span>
          <kbd>⌘ K</kbd>
        </button>
      </header>

      <section class="stage" aria-label="3D character carousel">
        <div class="stage-copy">
          <p class="eyebrow">${a.universe} // ${a.faction}</p>
          <h1>${a.name}</h1>
          <p class="subtitle">${a.role}</p>
        </div>

        <div class="carousel-wrap">
          <button class="nav-arrow nav-left" id="prevBtn" aria-label="Previous character">‹</button>
          <div class="carousel" id="carousel">
            ${e.map((t,r)=>{let i=r-o;i>e.length/2&&(i-=e.length),i<-e.length/2&&(i+=e.length);const n=Math.abs(i)<=3;return`
                <button class="character-card ${r===o?"selected":""}" data-index="${r}" style="--offset:${i};--cardColor:${t.color};${n?"":"opacity:0"}" aria-label="View ${t.name}">
                  ${h(t,!0)}
                  <span class="card-name">${t.name}</span>
                </button>`}).join("")}
          </div>
          <button class="nav-arrow nav-right" id="nextBtn" aria-label="Next character">›</button>
        </div>

        <button class="main-character" id="openDetails" style="--hero:${a.color};--accent:${a.accent}" aria-label="Open ${a.name} profile">
          ${h(a)}
          <span class="platform"></span>
          <span class="drag-label"><i></i> Drag to rotate</span>
        </button>

        <aside class="quick-panel">
          <div class="identity">
            <span class="identity-label">Identity</span>
            <strong>${a.realName}</strong>
          </div>
          <div class="stat-row"><span>Power</span><div class="meter"><i style="width:${a.id==="batman"?78:92}%"></i></div></div>
          <div class="stat-row"><span>Intel</span><div class="meter"><i style="width:${a.id==="joker"?88:84}%"></i></div></div>
          <button class="profile-btn" id="profileBtn">View profile <span>↗</span></button>
        </aside>
      </section>

      <footer class="bottombar">
        <div class="mode-switch">
          <button class="${p==="hero"?"active":""}" data-look="hero">${d==="hero"?"Hero":"Villain"} form</button>
          <button class="${p==="civilian"?"active":""}" data-look="civilian">${d==="hero"?"Civilian":"Alter ego"}</button>
        </div>
        <div class="character-count"><strong>${String(o+1).padStart(2,"0")}</strong><span>/ ${String(e.length).padStart(2,"0")}</span></div>
      </footer>

      ${l?S(a):""}
      ${c?L(e):""}
    </main>`,k()}function S(e){return`
    <div class="overlay" id="detailOverlay">
      <article class="detail-panel">
        <button class="close-btn" id="closeDetail" aria-label="Close">×</button>
        <div class="detail-visual" style="--hero:${e.color};--accent:${e.accent}">
          ${h(e)}
        </div>
        <div class="detail-content">
          <p class="eyebrow">${e.universe} // ${e.faction}</p>
          <h2>${e.name}</h2>
          <p class="detail-role">${e.realName} · ${e.role}</p>
          <blockquote>“${e.quote}”</blockquote>
          <div class="detail-grid">
            <div><span>Enemies</span><strong>${e.enemy}</strong></div>
            <div><span>Partners</span><strong>${e.partner}</strong></div>
          </div>
          <div class="items-section">
            <span>Signature gear</span>
            <div class="items-list">${e.items.map((a,t)=>`
              <button class="item-chip" style="--item:${t}">
                <i>${t===0?"◇":t===1?"◉":"✦"}</i>
                <b>${a}</b>
              </button>`).join("")}
            </div>
          </div>
          ${e.ability==="JARVIS"?$():`
            <button class="game-btn" id="gameBtn"><span>▶</span> Launch ${e.ability}</button>`}
        </div>
      </article>
    </div>`}function $(){return`
    <section class="jarvis-panel" id="jarvisPanel">
      <div class="jarvis-head"><span class="jarvis-orb"></span><div><strong>J.A.R.V.I.S.</strong><small>ONLINE · STARK SYSTEMS</small></div><b>•••</b></div>
      <div class="jarvis-message">Good evening, Mr. Stark. Which protocol shall we activate?</div>
      <div class="jarvis-actions">
        <button data-action="Armor status">Armor status</button>
        <button data-action="Run diagnostics">Run diagnostics</button>
        <button data-action="Find a mission">Find a mission</button>
      </div>
    </section>`}function L(e){return`
    <div class="search-modal" id="searchModal">
      <div class="search-box">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"></circle><path d="m16 16 4 4"></path></svg>
        <input id="characterSearch" type="search" placeholder="Search heroes or villains..." autocomplete="off" />
        <button id="closeSearch">ESC</button>
      </div>
      <div class="search-results" id="searchResults">
        ${e.map(a=>`
          <button class="search-result" data-search-id="${a.id}">
            <span class="search-avatar" style="--hero:${a.color}">${a.name.charAt(0)}</span>
            <span><strong>${a.name}</strong><small>${a.realName} · ${a.universe}</small></span>
            <b>›</b>
          </button>`).join("")}
      </div>
    </div>`}function k(){document.querySelectorAll("[data-mode]").forEach(e=>e.addEventListener("click",()=>{d=e.dataset.mode,o=0,p="hero",l=!1,s()})),document.querySelectorAll("[data-look]").forEach(e=>e.addEventListener("click",()=>{p=e.dataset.look,s()})),document.querySelectorAll("[data-index]").forEach(e=>e.addEventListener("click",()=>{o=Number(e.dataset.index),l=!1,s()})),document.querySelector("#prevBtn")?.addEventListener("click",()=>v(-1)),document.querySelector("#nextBtn")?.addEventListener("click",()=>v(1)),document.querySelector("#openDetails")?.addEventListener("click",()=>{l=!0,s()}),document.querySelector("#profileBtn")?.addEventListener("click",()=>{l=!0,s()}),document.querySelector("#searchTrigger")?.addEventListener("click",()=>{c=!0,s(),setTimeout(()=>document.querySelector("#characterSearch")?.focus(),0)}),document.querySelector("#closeDetail")?.addEventListener("click",()=>{l=!1,s()}),document.querySelector("#closeSearch")?.addEventListener("click",()=>{c=!1,s()}),document.querySelectorAll("[data-search-id]").forEach(e=>e.addEventListener("click",()=>{o=m().findIndex(t=>t.id===e.dataset.searchId),c=!1,s()})),document.querySelector("#characterSearch")?.addEventListener("input",e=>{const a=e.target.value.toLowerCase(),t=m().filter(r=>`${r.name} ${r.realName} ${r.universe}`.toLowerCase().includes(a));document.querySelector("#searchResults").innerHTML=t.length?t.map(r=>`
      <button class="search-result" data-search-id="${r.id}">
        <span class="search-avatar" style="--hero:${r.color}">${r.name.charAt(0)}</span>
        <span><strong>${r.name}</strong><small>${r.realName} · ${r.universe}</small></span><b>›</b>
      </button>`).join(""):'<div class="no-results">No characters found</div>',document.querySelectorAll("[data-search-id]").forEach(r=>r.addEventListener("click",()=>{o=m().findIndex(n=>n.id===r.dataset.searchId),c=!1,s()}))}),document.querySelectorAll(".jarvis-actions button").forEach(e=>e.addEventListener("click",()=>{const a=document.querySelector(".jarvis-message"),t={"Armor status":"All Mark systems are nominal. Arc reactor output: 96%.","Run diagnostics":"Diagnostics complete. Suit integrity: 100%. No anomalies detected.","Find a mission":"Three mission signals detected. Nearest threat: 8.2 kilometers."};a.textContent=t[e.dataset.action]})),document.querySelector("#gameBtn")?.addEventListener("click",()=>A(m()[o])),document.addEventListener("keydown",w),q(),E()}function v(e){const a=m();o=(o+e+a.length)%a.length,s()}function w(e){(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"&&(e.preventDefault(),c=!0,s(),setTimeout(()=>document.querySelector("#characterSearch")?.focus(),0)),e.key==="Escape"&&(c?(c=!1,s()):l&&(l=!1,s())),!l&&!c&&e.key==="ArrowLeft"&&v(-1),!l&&!c&&e.key==="ArrowRight"&&v(1)}function q(){const e=document.querySelector(".stage");let a;e?.addEventListener("wheel",t=>{Math.abs(t.deltaY)<10||(clearTimeout(a),a=setTimeout(()=>v(t.deltaY>0?1:-1),80))},{passive:!0})}function E(){const e=document.querySelector(".main-character");if(!e)return;let a=0;e.addEventListener("pointerdown",t=>{a=t.clientX,e.setPointerCapture(t.pointerId)}),e.addEventListener("pointerup",t=>{const r=t.clientX-a;Math.abs(r)>40&&v(r>0?-1:1)})}function A(e){const a=document.createElement("div");a.className="game-modal",a.innerHTML=`
    <div class="game-panel">
      <button class="close-btn" id="closeGame">×</button>
      <p class="eyebrow">${e.universe} // Training Protocol</p>
      <h2>${e.ability}</h2>
      <div class="mini-game" id="miniGame">
        <div class="game-grid"></div>
        <button class="target" id="target" aria-label="Hit target"></button>
        <div class="game-hud"><span>Targets <b id="score">0</b></span><span>Time <b id="timer">20</b></span></div>
      </div>
    </div>`,b.appendChild(a);let t=0,r=20;const i=a.querySelector("#target"),n=a.querySelector("#score"),u=a.querySelector("#timer"),f=()=>{i.style.left=`${12+Math.random()*76}%`,i.style.top=`${18+Math.random()*64}%`};i.addEventListener("click",()=>{t++,n.textContent=t,f()}),a.querySelector("#closeGame").addEventListener("click",()=>a.remove());const y=setInterval(()=>{r--,u.textContent=r,r<=0&&(clearInterval(y),i.disabled=!0,u.textContent="DONE")},1e3);f()}s();
