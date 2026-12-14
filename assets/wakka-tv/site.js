"use strict";
const images = window.WakkaAssets.images;
const site = window.WakkaSnapshot ? "https://wakkatobakka.github.io/" : "./";
const github = "https://github.com/Wakkatobakka/";
const histories = site + "bridges-before-you-played-them/";
const atlusArchive = site + "atlus-flip-phone-archive/";
const omni = github + "Omni-Player/releases";
const apple = github + "Apple-Bridge/releases";
const omniGuide = github + "Omni-Player/blob/main/GAME_GUIDE.md";
const appleGuide = github + "Apple-Bridge/blob/main/GAME_GUIDE.md";
const channel = "https://www.youtube.com/@MegaCollegedropout";

const games = {
  dirge: {title:"Dirge of Cerberus: Lost Episode", platform:"DoJa", status:"In Omni Player", image:"dirge", position:"center 47%", standalone:github+"Dirge-Bridge/releases", standaloneLabel:"Get Dirge Bridge", history:histories+"stories/dirge/index.html",
    intro:"The flip-phone Final Fantasy VII game that started Omni Player.",
    storyTitle:"The first bridge",
    story:"This started with getting Vincent onto my phone. The work on sound, aim and controls eventually made its way into Omni Player. The standalone bridge now imports the complete English game ZIP on Android.",
    credits:"English patch and preservation work by TurquoiseHammer, Yuvi, Odysseus, Shinra Archaeology, and the Keitai preservation community."},
  snow: {title:"Final Fantasy VII Snowboarding", platform:"DoJa", status:"In Omni Player", image:"snow", position:"center 64%", standalone:github+"FFVII-Snowboarding-Bridge/releases", standaloneLabel:"Get Snowboarding Bridge", history:histories+"stories/ffvii-snowboarding/",
    intro:"Cloud’s flip-phone downhill run, back on Android.",
    storyTitle:"Cloud was upside down",
    story:"The first time the rider showed up, I was looking out from inside Cloud’s chest. Once Cloud fit on the screen, he and the entire course were upside down. The bridge history follows the fixes and how the original keypad changed the way the game felt to play."},
  dxv: {title:"Devil May Cry: Dante × Vergil", platform:"BREW", status:"In Omni Player", image:"guide--U2AGsdV8rQ",
    intro:"Dante’s old BREW phone game, in English. Play with the original keypad or switch to labeled buttons.",
    storyTitle:"Music and effects in the same fight",
    story:"The original game gives you separate music and sound-effect options. Open the gameplay menu and tap Music + Effects to hear both together. Omni keeps the game’s original keypad available alongside editable touch controls."},
  kh: {title:"Kingdom Hearts coded", platform:"DoCoMo STAR", status:"In Omni Player", image:"kh", position:"center 43%",
    intro:"The original DoCoMo game with local saves and a growing English patch. Load one combined ZIP or bring the Online STAR and SD data ZIPs in either order.",
    storyTitle:"From the reveal to Wonderland",
    story:"The reveal shows the game running on Android. The Wonderland follow-up is where the boxes got the better of me. The English overlay covers menus, much of the early story, and four original movies. More story text still needs translating.",
    credits:"Recovery by Yuvi and the Keitai team, with desktop STAR support by the openDoJa contributors. Omni’s partial English overlay is independent and heavily AI-assisted. Aid1043 translated the demo and has worked on a separate translation of the original."},
  franken: {title:"Resident Evil: Genesis", platform:"BREW", status:"In Omni Player", image:"franken", position:"center 24%", history:histories+"stories/resident-evil-genesis/index.html",
    intro:"I got flip-phone Resident Evil running. Then I let AI play it.",
    storyTitle:"The Frankenphone experiment",
    story:"Genesis was already running on Android when I tried giving AI a turn. The video follows that experiment. The game itself is in Omni Player, and the bridge history goes back to the early work getting Jill through the mansion."},
  crash: {title:"Chokkan Crash Bandicoot", platform:"DoJa", status:"In Omni Player", image:"crash", intro:"A tilt-controlled Crash Bandicoot game made for Japanese flip phones."},
  deadshot: {title:"Devil May Cry: DeadShot", platform:"DoJa", status:"In Omni Player", image:"deadshot", standalone:github+"DeadShot-Bridge/releases", standaloneLabel:"Get DeadShot Bridge", intro:"Dante’s flip-phone outing, with a standalone Android bridge."},
  rush: {title:"Mega Man: Rush Marine", platform:"BREW", status:"In Omni Player", image:"rush", standalone:github+"Rush-Marine-Bridge/releases", standaloneLabel:"Get Rush Marine Bridge", intro:"Mega Man’s underwater BREW game on Android."},
  re4: {title:"Resident Evil 4", platform:"Zeebo", status:"In Omni Player", image:"re4", history:histories+"stories/re4-zeebo/", intro:"The Zeebo edition led to one of my favorite bugs. Leon’s gun and knife showed up. Leon took his time."},
  blue: {title:"Blue Dragon", platform:"Xbox 360", status:"Prototype", image:"blue", intro:"An early re:Blue Android test. The project stalled when the files got too big to move around reliably."},
  aigis: {title:"Persona 3 Aigis: The First Mission", platform:"Windows", status:"Private test", image:"aigis", atlusRecord:"persona-3-aigis", intro:"A private Android test of G-MODE’s PC release of the feature-phone game."},
  dds: {title:"Digital Devil Saga: A’s TEST Server", platform:"Windows", status:"Private test", image:"dds", atlusRecord:"dds-as-test-server", intro:"A private Android test of G-MODE’s PC release of the feature-phone game."},
  bioshock: {title:"BioShock 3D", platform:"BREW", status:"In Omni Player", image:"bioshock", intro:"Getting the keypad-phone BioShock running got my phone hot enough to break out a baby thermometer."},
  mgs: {title:"Metal Gear Solid Mobile", platform:"BREW", status:"In Omni Player", image:"mgs", intro:"Snake’s BREW outing on Android."},
  silent: {title:"Silent Hill: The Escape", platform:"iPhone", status:"In Omni Player", image:"silent", appleBridge:true, intro:"The original iPhone Silent Hill running on Android."},
  mass: {title:"Mass Effect Galaxy", platform:"iPhone", status:"In Omni Player", image:"mass", appleBridge:true, intro:"Jacob’s worst vacation, back on a phone."}
};

const hybridData=window.WakkaAssets;
const videos=hybridData.videos;
const releaseTrailer=videos.find(v=>v.wide);

const archiveLinks = [
  ["DoJa","Japanese i-appli games","doja-archive/"],
  ["Qualcomm BREW","Carrier games for keypad phones","qualcomm-brew-archive/"],
  ["J2ME","Java games for keypad phones","j2me-archive/"],
  ["Zeebo","Tectoy’s download-only console","zeebo-archive/"],
  ["ExEn","In-Fusio’s early phone games","exen-game-archive/"],
  ["N-Gage","Nokia’s game deck and mobile service","ngage-archive/"]
];

const main = document.querySelector("#main");
const offsiteMark = '<span class="offsite-mark" aria-hidden="true">↗</span>';
const isOffsite = url => /^https?:\/\//.test(url) && new URL(url).origin !== "https://wakkatobakka.github.io";
const link = (url, label, style = "") => `<a class="btn ${style}" href="${url}">${label}${isOffsite(url) ? " " + offsiteMark : ""}</a>`;
const external = (url, label, style = "") => `<a class="btn ${style}" href="${url}" target="_blank" rel="noopener">${label} ${offsiteMark}</a>`;
const gameUrl = slug => `#game/${slug}`;
const videoUrl = video => `https://www.youtube.com/${video.short ? "shorts/" : "watch?v="}${video.externalId||video.id}`;
const gameEntries = Object.entries(games);
const image = (key, position = "center", eager = false) => `<img src="${images[key]}" alt="" style="--position:${position}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const tag = status => `<span class="tag ${status.includes("test") || status === "In development" ? "test" : status === "Prototype" ? "prototype" : ""}">${status}</span>`;
const filmTrigger=(video,title=video.title)=>tuneById.has(video.id)
  ? `<button type="button" class="film-button" data-film="${video.id}">${title}</button>`
  : `<a href="${videoUrl(video)}" target="_blank" rel="noopener">${title} ${offsiteMark}</a>`;
const videoLink=(video,position,eager=false)=>{
  const local=tuneById.has(video.id);
  const back=video.portrait?`<img class="soft-back" alt="" aria-hidden="true" src="${images[video.image]}" loading="lazy">`:"";
  const body=back+image(video.image,position,eager)
    + '<span class="video-preview-fallback" aria-hidden="true" hidden>Preview unavailable</span>'
    + '<span class="play" aria-hidden="true"><span class="play-icon"></span></span>';
  return local
    ? `<button type="button" class="photo film-button" data-film="${video.id}" aria-label="Play ${tuneById.get(video.id).title}">${body}</button>`
    : `<a class="photo${video.portrait?" short-art":""}" href="${videoUrl(video)}" aria-label="Watch ${video.title} on YouTube" target="_blank" rel="noopener">${body}</a>`;
};
const videoCard=(video,eager=false)=>{
  const g=games[video.game];
  const shortClip=tuneById.get(video.id)?.youtube;
  const game=g?gameUrl(video.game):video.catalog?"#game-"+video.catalog:null;
  const lead=video.status==="Preview footage"?"Preview":video.type;
  const info=g?.platform||video.status;
  const detail=game?`<a href="${game}">${g?.title||video.series}</a>`:`<p>${video.series}</p>`;
  const extra=video.wide?`<a href="https://www.youtube.com/watch?v=${video.wide}" target="_blank" rel="noopener">Widescreen ${offsiteMark}</a>`:"";
  return `<article class="card">${videoLink(video,video.image===g?.image?g.position:"center",eager)}
    <div class="card-copy">
      <p class="meta${lead==="Preview"?" preview-note":""}">${lead==="Preview"?"Player update · Preview":lead+" · "+info}</p>
      <h3>${filmTrigger(video)}</h3>
      ${detail}
      ${(shortClip||extra)?`<div class="card-routes">${extra}${shortClip?`<a href="${shortClip}" target="_blank" rel="noopener">YouTube Short ${offsiteMark}</a>`:""}</div>`:""}
    </div></article>`;
};

const feature = (video, title, cta, position) => `
  <figure class="feature">
    ${videoLink(video, position, true)}
    <figcaption><div><p class="meta">${title}</p><div class="feature-title">${games[video.game].title}</div></div>${cta}</figcaption>
  </figure>`;

function homeCard(slug, title, label, description) {
  const game = games[slug];
  return `<article class="card">
    <a class="card-link" href="${gameUrl(slug)}">
      <div class="photo">${image(game.image, game.position)}</div>
      <div class="card-copy">
        <p class="meta">${label}</p>
        <h3>${title}</h3>
        <p>${description}</p>
        <span class="card-label">Open game page</span>
      </div>
    </a>
  </article>`;
}

function renderHome() {
  main.innerHTML = `
    <section class="hero" aria-labelledby="page-title">
      <div>
        <p class="eyebrow">Game preservation on Android</p>
        <h1 id="page-title"><span>I get weird</span> <span>old phone games</span> <span>running on</span> <span class="accent">modern Android.</span></h1>
        <p class="lede">I’m Wakka. I bring back flip-phone games, early iPhone oddities, and whatever else I fall into. Then I record what happens.</p>
        <div class="actions">${link("#games","Find a game","lime")}${link(omni,"Get Omni Player")}</div>
      </div>
      ${tvMarkup()}
    </section>
<section class="playthrough-preview" aria-labelledby="playthrough-preview-title" data-playthrough-preview>
  <div class="playthrough-preview-copy">
    <h2 id="playthrough-preview-title">Wakka’s Playthroughs</h2>
    <p>My latest checkpoints across Omni Player and Apple Bridge.</p>
    <a class="text-link" href="${site}playthroughs/">Read my checkpoints</a>
  </div>
  <div class="playthrough-preview-meter">
    <h3>The Big Picture</h3>
    <div class="playthrough-preview-figures" data-overview-figures hidden>
      <div class="playthrough-preview-donut">
        <svg viewBox="0 0 160 160" role="img" aria-label="Progress breakdown" data-overview-chart>
          <circle cx="80" cy="80" r="65" fill="none" stroke="#263e57" stroke-width="13"></circle>
          <g transform="rotate(-90 80 80)"></g>
        </svg>
        <div class="playthrough-preview-total"><strong data-overview-count="total"></strong><span>Tracked editions</span></div>
      </div>
      <dl class="playthrough-preview-stats">
        <div data-progress-stage="active"><dt>Underway</dt><dd data-overview-count="active"></dd></div>
        <div data-progress-stage="finished"><dt>Story finished+</dt><dd data-overview-count="finished"></dd></div>
        <div data-progress-stage="unrecorded"><dt>Unrecorded</dt><dd data-overview-count="unrecorded"></dd></div>
      </dl>
    </div>
    <p class="playthrough-preview-status" role="status" data-overview-status>See the playthrough log for published totals.</p>
  </div>
</section>
    <section class="section" aria-labelledby="workbench">
      <div class="section-head"><h2 id="workbench">From the workbench</h2>${link("#watch","Browse videos")}</div>
      <p class="project-note">A flip-phone Kingdom Hearts, a BREW Devil May Cry, and Cloud on a snowboard. All three are playable in Omni.</p>
      <div class="grid">
        ${homeCard("kh","Kingdom Hearts coded","In Omni Player · DoCoMo STAR","The original flip-phone game, with a growing English patch.")}
        ${homeCard("dxv","Devil May Cry: Dante × Vergil","In Omni Player · BREW","Dante’s BREW outing, with music and effects in the same fight.")}
        ${homeCard("snow","One more run","Omni Player + standalone · DoJa","Cloud’s flip-phone snowboarding game. Yes, that one.")}
      </div>
      <aside class="atlus-home-link" aria-label="Atlus Flip-Phone Archive">
        <p><strong>Atlus Flip-Phone Archive</strong><span>Persona, MegaTen, and the games Atlus made for Japanese phones.</span></p>
        ${link(atlusArchive, "Explore the archive")}
      </aside>
    </section>
    <section class="section" aria-labelledby="get-playing">
      <div class="section-head"><h2 id="get-playing" tabindex="-1">Get playing</h2></div>
      <p class="download-guide"><a href="#games">Find your game</a>, then choose <strong>How to play</strong> for the original files and import steps.</p>
      <div class="mini-grid">
        <article class="mini player" data-player="Omni-Player">
          <h3>Omni Player</h3>
          <p><strong class="edition-total" data-number>Multi-platform library</strong><span class="version" data-version>Public beta</span></p>
          <p>Flip phones, iPhone, N-Gage, Zeebo, and Zune HD in one app. Bring your original game files. Omni prepares each bridge when you load the game.</p>
          <div class="player-links">${link(omni,"Get Omni Player","lime")}<a href="${omni}" class="btn link" data-notes>Release notes ${offsiteMark}</a>${link(site+"playthroughs/","My playthroughs","link")}</div>
        </article>
        <article class="mini player" data-player="Apple-Bridge">
          <h3>Apple Bridge</h3>
          <p><strong class="edition-total" data-number>iPhone and iPad games</strong><span class="version" data-version>Public beta</span></p>
          <p>Just here for the early iPhone games? Bring the same original IPA files you’d use in Omni. The games keep their touchscreen and tilt controls.</p>
          <div class="player-links">${link(apple,"Get Apple Bridge")}<a href="${apple}" class="btn link" data-notes>Release notes ${offsiteMark}</a></div>
        </article>
      </div>

      </section>${projectsMarkup()}`;
  setupTV();
  mountTracker();
  mountPlayers();
}

// The finder, home totals and shared GitHub title badge all use the same JSON.
const snapshot=window.WakkaSnapshot;
let publicRoster=[];
let loadingRoster=null;
const getJson=async url=>{
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),8000);
  try {
    const answer=await fetch(url,{cache:"no-cache",signal:controller.signal});
    if(!answer.ok) throw new Error("Data unavailable");
    return await answer.json();
  } finally { clearTimeout(timer); }
};
function getRoster(){
  if(publicRoster.length) return Promise.resolve(publicRoster);
  if(!loadingRoster) loadingRoster=(async()=>{
    try {
      const data=snapshot?.catalog || await getJson("./assets/omni-catalog.json");
      const ids=new Set();
      for(const row of data.games) {
        if(!/^[a-z0-9-]+$/.test(row.id) || ids.has(row.id) || !row.title ||
          !Array.isArray(row.platforms) || !row.platforms.length ||
          (row.editionCount!=null && !(Number.isInteger(row.editionCount) && row.editionCount>0)))
          throw new Error("Invalid catalog entry");
        ids.add(row.id);
      }
      if(!ids.size) throw new Error("Empty catalog");
      publicRoster=data.games;
    } catch { /* Both game guides remain usable even during a Pages deployment. */ }
    return publicRoster;
  })().finally(()=>{loadingRoster=null;});
  return loadingRoster;
}

// Published betas can be marked as prereleases. Only count a published player APK.
// If GitHub is unavailable, keep the ordinary releases link and omit the version.
const releaseLookups=new Map();
function releaseInfo(repo) {
  if(snapshot) return Promise.resolve(snapshot.players[repo]);
  if(!releaseLookups.has(repo)){
    releaseLookups.set(repo,getJson("https://api.github.com/repos/Wakkatobakka/"+repo+"/releases")
    .then(rows=>{
      const eligible=rows.filter(row=>row.published_at && !row.draft &&
        /^v?\.?\d+(?:\.\d+){2}(?:-beta[.-]?\d*)?$/i.test(row.tag_name) &&
        !/preview|private|internal/i.test(row.name||""));
      for(const row of eligible.sort((a,b)=>Date.parse(b.published_at)-Date.parse(a.published_at))) {
        const apk=row.assets?.find(file=>file.state==="uploaded" && file.size>0 &&
          /\.apk$/i.test(file.name) && !/preview|private|debug|internal/i.test(file.name));
        if(apk) return {version:row.tag_name.replace(/^v\.?/i,""),size:apk.size,tag:row.tag_name};
      }
      return null;
    }).catch(()=>null));
  }
  return releaseLookups.get(repo);
}
function mountPlayers(){
  const roster=getRoster();
  for(const card of main.querySelectorAll("[data-player]")){
    const repo=card.dataset.player;
    const omniCard=repo==="Omni-Player";
    const version=card.querySelector("[data-version]");
    const total=card.querySelector("[data-number]");
    const notes=card.querySelector("[data-notes]");
    releaseInfo(repo).then(info=>{
      if(!info || !card.isConnected) return;
      version.textContent="Public beta "+info.version+" · "+(info.size/1000000).toFixed(2)+" MB";
      notes.href=github+repo+"/releases/tag/"+encodeURIComponent(info.tag);
    });
    roster.then(rows=>{
      if(!rows.length || !card.isConnected)return;
      const editions=rows.reduce((sum,row)=>sum+(row.editionCount||1),0);
      const ios=rows.filter(row=>row.platforms.includes("iPhone")).length;
      total.textContent=omniCard ? rows.length+" titles · "+editions+" editions" : ios+" iPhone and iPad games";
    });
  }
}

const catalogPages={
  'kingdom-hearts-coded':'kh','devil-may-cry-dante-x-vergil':'dxv','dirge-of-cerberus-lost-episode':'dirge','final-fantasy-vii-snowboarding':'snow','resident-evil-genesis':'franken','chokkan-crash':'crash','deadshot':'deadshot','mega-man-rush-marine':'rush','resident-evil-4':'re4','bioshock-3d':'bioshock','metal-gear-solid-mobile':'mgs','silent-hill-the-escape':'silent','mass-effect-galaxy':'mass'
};

let pendingOverview;
function mountTracker(){
  const root=main.querySelector('[data-playthrough-preview]');
  if(!root)return;
  const figures=root.querySelector('[data-overview-figures]');
  const status=root.querySelector('[data-overview-status]');
  function draw(summary) {
    window.GameLogOverview.render(root,summary);
    for (const row of figures.querySelectorAll('[data-progress-stage]')) {
      row.hidden = summary[row.dataset.progressStage] === 0;
    }
    figures.hidden=false;
  }
  if(!pendingOverview)pendingOverview=(snapshot ? Promise.resolve(snapshot.tracker) : window.GameLogOverview.loadPublishedCatalog().then(c=>window.GameLogCore.summarize(c.games))).finally(()=>{pendingOverview=null});
  pendingOverview.then(summary=>{if(root.isConnected){draw(summary);status.hidden=true;}}).catch(()=>{});
}
function el(tagName,content,cls){
  const node=document.createElement(tagName);if(content!=null)node.textContent=content;if(cls)node.className=cls;return node;
}
function gameGuideLinks(row, style){
  if(!row)return [];
  const editions=row.appleGuideUrl
    ? [[row.guideUrl,row.platforms[0]+" guide"],[row.appleGuideUrl,"iPhone guide"]]
    : [[row.guideUrl,"How to play"]];
  return editions.flatMap(([url,label])=>{
    if(typeof url!=='string' || ![omniGuide,appleGuide].some(guide=>url.startsWith(guide+'#') && url.length>guide.length+1))return [];
    const anchor=el('a',label,'btn '+style);
    anchor.href=url;
    anchor.setAttribute('aria-label',label+' — '+row.title);
    anchor.insertAdjacentHTML('beforeend',' '+offsiteMark);
    return [anchor];
  });
}
function publicGamePage(row){
  const feature=catalogPages[row.id];
  if(feature){renderGame(feature,row);}
  else{
    main.replaceChildren();
    const head=el('section',null,'page-head catalog-game');
    head.append(el('p',row.platforms.join(' / '),'eyebrow'));
    const h=el('h1',row.title);h.id='page-title';head.append(h);
    if(row.blurb)head.append(el('p',row.blurb,'lede'));
    const actions=el('div',null,'actions');
    const howToPlay=gameGuideLinks(row,'lime');
    actions.append(...howToPlay);
    actions.insertAdjacentHTML('beforeend',link(omni,'Get Omni Player',howToPlay.length?'':'lime'));
    if(row.platforms.includes('iPhone'))actions.insertAdjacentHTML('beforeend',link(apple,'Get Apple Bridge'));
    actions.insertAdjacentHTML('beforeend',link('#games','All games','link'));
    head.append(actions);
    main.append(head);
    const clips=videos.filter(v=>v.catalog===row.id);
    if(clips.length)main.insertAdjacentHTML("beforeend",`<section class="video-row"><div class="grid">${clips.map(v=>videoCard(v)).join("")}</div></section>`);
  }
}
const standaloneBadge = game => game?.standalone ? 'Standalone app available' : '';
function catalogBadge(game) {
  if (!game) return '';
  if (game.status !== 'In Omni Player') return game.status;
  return standaloneBadge(game) || 'Featured game page';
}

function fullGameFinder(){
  main.innerHTML=`<section class="page-head"><h1 id="page-title">Find a game</h1><p>Browse supported games, standalone bridges, and projects featured on Wakka TV.</p></section>
    <div class="search-row"><label>Search games<input id="game-search" type="search" placeholder="Search by title, edition, or filename"></label><label>Platform<select id="platform"></select></label></div>
    <nav class="actions catalog-guides" aria-label="Game guides">${link(omniGuide,'Omni Player Game Guide')}${link(appleGuide,'Apple Bridge Game Guide')}</nav>
    <div class="game-availability">
      <label><input type="checkbox" id="public-releases"> Public releases only</label>
      <p class="count">All public releases here are in Omni Player. The iPhone lineup is shared with Apple Bridge.</p>
    </div>
    <p class="count" role="status" id="game-count"></p><ul class="results" id="game-results"></ul>`;
  const search=main.querySelector('#game-search'),platform=main.querySelector('#platform'),list=main.querySelector('#game-results'),count=main.querySelector('#game-count');
  const publicOnly=main.querySelector('#public-releases');
  function updateOptions(){
    const active=platform.value;
    const platforms=[...new Set([...publicRoster.flatMap(g=>g.platforms),...gameEntries.map(([,g])=>g.platform)])].sort();
    platform.replaceChildren(new Option('All platforms',''),...platforms.map(p=>new Option(p,p)));platform.value=platforms.includes(active)?active:'';
  }
  function refresh(){
    if(!publicRoster.length){
      count.textContent="Loading games…";
      return;
    }
    const present=new Set(publicRoster.map(g=>catalogPages[g.id]).filter(Boolean));
    const rows=publicRoster.map(row=>{
      const g=games[catalogPages[row.id]];return {title:g?.title||row.title,platforms:row.platforms,status:g?.status||'In Omni Player',badge:catalogBadge(g),url:'#game-'+row.id,extra:[row.title,row.files,row.edition].join(' '),row};
    });
    for(const [slug,g] of gameEntries)if(!present.has(slug) && g.status!=="In Omni Player")rows.push({title:g.title,platforms:[g.platform],status:g.status,badge:catalogBadge(g),url:gameUrl(slug),extra:''});
    const q=search.value.trim().toLowerCase();
    const hits=rows.filter(g=>{
      const matchesAvailability=!publicOnly.checked||g.status==='In Omni Player';
      const matchesPlatform=!platform.value||g.platforms.includes(platform.value);
      const searchable=[g.title,g.extra,...g.platforms].join(' ').toLowerCase();
      return matchesAvailability&&matchesPlatform&&searchable.includes(q);
    }).sort((a,b)=>a.title.localeCompare(b.title));
    list.replaceChildren(...hits.map(g=>{
      const li=el('li'),a=el('a',null,'result'),label=el('span');a.href=g.url;label.append(el('strong',g.title),el('span',g.platforms.join(' / '),'meta'));
      a.append(label);
      if (g.badge) {
        const tone = /test|development|Prototype/.test(g.status) ? 'tag test' : 'tag';
        a.append(el('span', g.badge, tone));
      }
      li.append(a);
      const guideLinks=gameGuideLinks(g.row,'link');
      if(guideLinks.length){
        const actions=el('div',null,'result-guides');
        actions.append(...guideLinks);
        li.append(actions);
      }
      return li;
    }));
    count.textContent=hits.length?hits.length+(hits.length===1?' catalog entry':' catalog entries'):'No matches. Try another title or platform.';
    const available=hits.filter(g=>g.status==='In Omni Player').length;
    const other=hits.length-available;
    if(other)count.append(el('span',available+' in Omni Player · '+other+(other===1?' test project':' test projects'),'breakdown'));
  }
  updateOptions();refresh();
  search.oninput=refresh;platform.onchange=refresh;publicOnly.onchange=refresh;
  getRoster().then(rows=>{
    if(!list.isConnected)return;
    if(!rows.length){
      search.disabled=true;platform.disabled=true;publicOnly.disabled=true;
      count.textContent="The catalog couldn’t load. Both game guides are available above.";
      const retry=el("button","Try again","btn");
      retry.onclick=fullGameFinder;list.before(retry);
      return;
    }
    updateOptions();refresh();
  });
}

function renderGame(slug,row) {
  const game = games[slug];
  const matches = videos.filter(video => video.game === slug).sort((a,b)=>Number(a.portrait||false)-Number(b.portrait||false));
  const first = matches[0];
  const film = tuneById.get(first?.id);
  const videoLabel = film ? "Wakka TV" : first?.type === "Trailers" ? "Watch the trailer" : "On YouTube";
  const visual = first
    ? feature(
        first,
        film===channels[0] ? "Release trailer" : videoLabel,
        film
          ? `<button type="button" class="btn link" data-film="${first.id}">${film===channels[0] ? "Play trailer" : "Play film"}</button>`
          : external(videoUrl(first),"Watch video","link"),
        game.position,
      )
    : `<figure class="feature"><div class="photo">${image(game.image,game.position,true)}</div></figure>`;
  const howToPlay = gameGuideLinks(row,"lime");
  if(!row && game.status==="In Omni Player"){
    const id=Object.keys(catalogPages).find(id=>catalogPages[id]===slug);
    if(id)howToPlay.push(...gameGuideLinks({guideUrl:game.appleBridge?appleGuide+"#"+id:omniGuide+"#game-"+id},"lime"));
  }
  const install = game.status === "In Omni Player" ? link(omni,"Get Omni Player",howToPlay.length ? "" : "lime") : "";
  const alternativeInstall = game.standalone ? link(game.standalone,game.standaloneLabel)
    : game.appleBridge ? link(apple,"Get Apple Bridge") : "";
  const standaloneStatus = standaloneBadge(game);
  const archiveEntry = game.atlusRecord ? link(atlusArchive + "#game/" + game.atlusRecord, "Read the original phone-game record") : "";
  const historyAction = game.history && !game.story ? link(game.history,"Read the bridge history") : "";
  const gameActions = install + alternativeInstall + archiveEntry + historyAction;
  const story = game.story ? `<article>
      <h2>${game.storyTitle}</h2><p>${game.story}</p>
      ${game.history ? link(game.history,"Read the bridge history","link") : ""}
    </article>` : "";
  const credit = game.credits ? `<p>${game.credits}</p>` : "";
  const more = matches.slice(1);
  main.innerHTML = `
    <section class="detail">
      <div class="detail-back">${link("#games","All games","link")}</div>
      <div class="detail-top">
        <div><p class="eyebrow">${game.platform}</p>
          <h1 id="page-title">${game.title}</h1>
          ${tag(game.status)}
          ${standaloneStatus ? tag(standaloneStatus) : ""}
          <p class="lede">${game.intro}</p>
          ${gameActions || howToPlay.length ? `<div class="actions">${gameActions}</div>` : ""}
        </div>
        ${visual}
      </div>
    </section>
    ${story || credit ? `
      <section class="section story">
        ${story}
        ${credit ? `<aside class="mini"><h3>Credits</h3>${credit}</aside>` : ""}
      </section>` : ""}
    ${more.length ? `<section class="section"><div class="section-head"><h2>More videos</h2></div><div class="grid">${more.map(video=>videoCard(video)).join("")}</div></section>` : ""}`;
  if(howToPlay.length)main.querySelector('.detail .actions').prepend(...howToPlay);
}

function renderArchives() {
  main.innerHTML = `
    <section class="page-head"><h1 id="page-title">Archives</h1><p>Browse original platform catalogs and the stories behind the Android bridges.</p></section>
    <article class="atlus-feature" aria-labelledby="atlus-feature-title">
      <div>
        <h2 id="atlus-feature-title"><span>Atlus</span> Flip-Phone Archive</h2>
        <p>Follow Persona, MegaTen, and Etrian Odyssey through Japan’s flip-phone era. See what came out, what survives, and what you can still play today.</p>
        <a class="btn atlus-open" href="${atlusArchive}">Explore the archive</a>
      </div>
      <nav class="atlus-entry-panel" aria-labelledby="atlus-entry-title">
        <h3 id="atlus-entry-title">Start here</h3>
        <ul>
          <li><a href="${atlusArchive}#game/persona-2-lost-memories">Persona 2: Lost Memories</a></li>
          <li><a href="${atlusArchive}#game/smt-if-hazama-chapter">Shin Megami Tensei if…: Hazama Chapter</a></li>
          <li><a href="${atlusArchive}#g-mode">Official G-MODE rereleases</a></li>
        </ul>
      </nav>
    </article>
    <div class="grid archive-grid">
      ${archiveLinks.map(([title,desc,path]) => `<article class="mini"><h3>${title}</h3><p>${desc}</p>${link(site+path,"Browse "+title)}</article>`).join("")}
    </div>
    <section class="section mini-grid">
      <article class="mini"><h3>Bridges Before You Played Them</h3><p>Build histories, screenshots, and the receipts behind the fixes.</p>${link(histories,"Read the histories")}</article>
      <article class="mini"><h3>Wakka’s Playthroughs</h3><p>Checkpoints from Omni Player and Apple Bridge.</p>${link(site+"playthroughs/","Read the playthroughs")}</article>
    </section>`;
}

const channels = [
  ["dirge","Dirge","The game that started Omni","dirge-screen","hhzvpXt2kao","One More Fight"],
  ["snow","Snowboarding","Public bridge · DoJa","snow-art","Se1uP3ZUs40","One More Run"],
  ["rush","Rush Marine","Public bridge · BREW","rush-hero","rush","Have You Seen This Dog?"],
  ["deadshot","DeadShot","Public bridge · DoJa","deadshot","9F-HklxoYas","The Skull Hiding in 84 KB"],
  ["kh","KH coded","In Omni Player · DoCoMo STAR","kh-screen","4jylYPDnLgI","Next Stop, Wonderland"],
  ["franken","Frankenphone","Experiment · BREW","franken-art","xKuoBfHXNCY","Frankenphone"],
  ["blue","re:Blue","Private tech demo","blue","TnFL-oFwJQY","re:Blue on Android"]
].map(([game,short,caption,poster,id,title])=>({game,short,caption,poster,id,title}));
channels.unshift({
  game: releaseTrailer.game,
  short: "Coded trailer",
  caption: "From the archive · Release trailer",
  poster: releaseTrailer.image,
  id: releaseTrailer.id,
  title: releaseTrailer.title,
  movie: "kh-release-wide",
  youtube: videoUrl(releaseTrailer),
});
const tuneById = new Map(channels.map(c=>[c.id,c]));
const rushFilm=tuneById.get("rush");
rushFilm.youtube=videoUrl(videos.find(v=>v.id==="rush"));
const theater = document.querySelector("#cinema");
let selectedChannel = 0;
let returnFocus = null;
let displayOnTV = false;
let screenPlayer = null;

function getMovie(slug){return site+"assets/wakka-tv/"+slug+".mp4";}
function newPlayer(c) {
  const v=document.createElement("video");
  v.controls=true; v.playsInline=true; v.preload="metadata";
  v.setAttribute("aria-label",c.title); v.poster=images[c.poster]; v.src=getMovie(c.movie || c.game);
  return v;
}
function disposePlayer() {
  if(!screenPlayer) return;
  screenPlayer.pause();
  screenPlayer.removeAttribute("src");
  screenPlayer.load();
  screenPlayer.remove();
  screenPlayer=null;
}
function begin(v) { v.play().catch(() => {}); }
function openCinema(c, fromTV=false) {
  returnFocus=document.activeElement;
  displayOnTV=fromTV;
  let resume=true;
  if(fromTV && screenPlayer) resume=!screenPlayer.paused;
  else { disposePlayer(); screenPlayer=newPlayer(c); }
  document.querySelector("#film-name").textContent=c.title;
  document.querySelector("#film-status").textContent=games[c.game].platform+" · "+games[c.game].status;
  document.querySelector("#cinema-game").href=gameUrl(c.game);
  const youtubeLink=document.querySelector("#cinema-youtube");
  youtubeLink.hidden=!c.youtube;
  if(c.youtube) youtubeLink.href=c.youtube;
  document.querySelector("#cinema-screen").replaceChildren(screenPlayer);
  theater.showModal();
  if(resume) begin(screenPlayer);
}
theater.querySelector(".close-film").addEventListener("click",()=>theater.close());
theater.addEventListener("click",e=>{
  if(e.target!==theater) return;
  const r=theater.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)theater.close();
});
theater.addEventListener("close",()=>{
  const glass=document.querySelector("#tv-glass");
  if(displayOnTV && glass && screenPlayer) {
    const resume=!screenPlayer.paused;
    glass.replaceChildren(screenPlayer);
    if(resume) begin(screenPlayer);
  } else disposePlayer();
  displayOnTV=false;
  if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
  returnFocus=null;
});
document.querySelector("#cinema-game").addEventListener("click",()=>{displayOnTV=false;theater.close()});
function tvMarkup() {
  return `<figure class="tv-unit" aria-label="Wakka TV">
    <div class="tv-housing">
      <div class="tv-front"><div class="tv-glass" id="tv-glass"></div>
        <div class="tv-hardware"><div class="grille" aria-hidden="true"></div><button id="tv-dial" class="tv-knob" type="button" title="Tune to the next channel" aria-label="Tune to the next channel"></button><span class="engraving" aria-hidden="true">TUNE</span><div class="grille" aria-hidden="true"></div></div>
      </div>
      <div class="tv-base"><span class="tv-brand">Wakka TV</span><label>Channel <select id="tv-selector">${channels.map((c,i)=>`<option value="${i}">${String(i+1).padStart(2,"0")} / ${c.short}</option>`).join("")}</select></label></div>
    </div>
    <figcaption class="tv-caption"><div aria-live="polite"><p id="tv-label" class="meta"></p><strong id="tv-title"></strong></div><div class="tv-caption-actions"><button type="button" class="tv-expand" id="tv-expand" hidden>Expand player</button><a class="btn link" id="tv-game">Game page</a></div></figcaption>
  </figure>`;
}
function setupTV() {
  const selector=document.querySelector("#tv-selector");
  const dial=document.querySelector("#tv-dial");
  const glass=document.querySelector("#tv-glass");
  const expand=document.querySelector("#tv-expand");
  function tune(i) {
    disposePlayer();
    selectedChannel=i; selector.selectedIndex=i;
    const c=channels[i];
    const number=String(i+1).padStart(2,"0");
    document.querySelector("#tv-title").textContent=games[c.game].title;
    document.querySelector("#tv-label").textContent=c.caption;
    document.querySelector("#tv-game").href=gameUrl(c.game);
    dial.style.setProperty("--angle",(i*44+20)+"deg");
    expand.hidden=true;
    glass.innerHTML=`<button type="button" class="tv-start" aria-label="Play ${c.title}"><img src="${images[c.poster]}" alt=""><span class="tv-osd">CH ${number}</span><span class="tv-play-hint"><i aria-hidden="true"></i>${c.title}</span></button>`;
    glass.querySelector("button").addEventListener("click",()=>{
      screenPlayer=newPlayer(c);
      glass.replaceChildren(screenPlayer);
      expand.hidden=false; begin(screenPlayer); screenPlayer.focus();
    });
  }
  dial.addEventListener("click",()=>tune((selectedChannel+1)%channels.length));
  selector.addEventListener("change",()=>tune(selector.selectedIndex));
  expand.addEventListener("click",()=>openCinema(channels[selectedChannel],true));
  tune(selectedChannel);
}

function projectsMarkup() {
  const bridgeIds=["dirge","deadshot","snow","rush"];
  return `<section class="section" aria-labelledby="bridges"><div class="section-head"><h2 id="bridges" tabindex="-1">Standalone bridges</h2></div>
    <p class="project-note">These games are also in Omni Player. Choose a standalone bridge to install one game as its own Android app. Bring your original game files.</p>
    <div class="bridge-row">${bridgeIds.map(slug=>{const g=games[slug];return `<article class="bridge-tile"><p class="meta">${g.platform}</p><h3><a href="${gameUrl(slug)}">${g.title}</a></h3>${link(g.standalone,"Download & setup")}</article>`}).join("")}</div>
  </section>
  <section class="section related-projects">
    <div><h2 id="tools" tabindex="-1">Tools I built</h2><div class="tool-list">${hybridData.tools.map(([name,desc,url])=>`<a href="${url}"><strong>${name} ${isOffsite(url) ? offsiteMark : ""}</strong><small>${desc}</small></a>`).join("")}</div></div>
    <article class="ripple-box"><p class="meta">The living archive</p><h2 id="ripple" tabindex="-1">RIPPLE</h2><p>Cosmic horror, weird humor, and occasional kindness. A fictional world told through incident reports, correspondence, and stories, written by Wakka with AI.</p><div class="actions">${link(site+"ripple/","Read the records")}${link(site+"ripple/records/the-bound.html","The Bound","link")}</div></article>
  </section>
  <section class="section"><h2 id="site-about" tabindex="-1">About Wakka</h2><p class="lede">I build and test these bridges on my phone with heavy AI assistance. The game pages and guides credit the people who recovered, translated, and kept the originals playable.</p><div class="actions">${link(histories,"Bridge histories")}</div></section>`;
}
const programs=hybridData.programs;
const watchTypes=[
  ["all","All videos"],["trailers","Trailers"],["recovery","Recovery updates"],
  ["experiments","Experiments"],["gameplay","Gameplay"],["updates","Player updates"]
];
function showGuide(){
  const slug=location.hash.split("/")[1];
  const current=Object.hasOwn(programs,slug)?slug:"";
  const program=programs[current];
  main.innerHTML=`<section class="page-head watch-heading">
    <div class="watch-title"><h1 id="page-title">Watch</h1>${external(channel+"/playlists","YouTube playlists","link")}</div>
    <nav class="show-row" aria-label="Wakka TV series">${Object.entries(programs).map(([key,s])=>
      `<a class="show-pick" href="#watch/${key}" ${current===key?'aria-current="page"':''}>
         <img src="${images[key]}" alt="${s.title}" width="1280" height="720">
       </a>`).join("")}</nav>
    </section>
    ${program?`<section class="program-intro"><div><a class="text-link" href="#watch">← All videos</a><h2>${program.title}</h2></div>
    ${external("https://www.youtube.com/playlist?list="+program.playlist,"Play on YouTube")}</section>`:""}
    <div class="watch-controls">
      <div class="watch-search"><label class="sr" for="watch-query">Search videos and games</label><input type="search" id="watch-query" placeholder="Search videos and games"></div>
      ${program?'':`<div class="filters" role="group" aria-label="Filter by video type">${watchTypes.map(([key,t],i)=>`<button type="button" class="btn" data-type="${key}" aria-pressed="${i===0}">${t}</button>`).join("")}</div>`}
    </div>
    <p class="count" id="watch-count" role="status"></p><div class="grid watch-grid" id="guide-cards"></div>
    <div class="catalog-note">${external(channel,"All uploads on YouTube")}</div>`;
  let type="all";
  const query=document.querySelector("#watch-query");
  const buttons=[...main.querySelectorAll(".filters button")];
  const pool=program?videos.filter(v=>program.ids.includes(v.id)):videos;
  function refresh(){
    const q=query.value.toLowerCase().trim();
    const filter=watchTypes.find(t=>t[0]===type)[1];
    const hits=pool.filter(v=>(type==="all"||v.type===filter)&&
      [v.title,games[v.game]?.title,v.series,v.original,v.status,v.type,
        ...Object.values(programs).filter(p=>p.ids.includes(v.id)).map(p=>p.title)]
      .filter(Boolean).join(" ").toLowerCase().includes(q));
    main.querySelector("#guide-cards").innerHTML=hits.map((v,i)=>videoCard(v,i<3)).join("");
    main.querySelector("#watch-count").textContent=hits.length?hits.length+(hits.length===1?" video":" videos"):"No matches. Try another title or clear the search.";
    buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.type===type)));
  }
  query.addEventListener("input",refresh);
  buttons.forEach(b=>b.addEventListener("click",()=>{type=b.dataset.type; refresh();}));
  refresh();
}

main.addEventListener("error", event => {
  if (!(event.target instanceof HTMLImageElement)) return;
  const fallback = event.target.parentElement.querySelector(".video-preview-fallback");
  if (!fallback) return;
  event.target.hidden = true;
  fallback.hidden = false;
}, true);

const header=document.querySelector(".site-header");
const navigation=header.querySelector(".nav");
function updateHeaderOffsets() {
  const headerBox=header.getBoundingClientRect();
  const navBox=navigation.getBoundingClientRect();
  const style=document.documentElement.style;
  style.setProperty("--header-height", headerBox.height+"px");
  style.setProperty("--brand-row-height", (navBox.top-headerBox.top)+"px");
  style.setProperty("--sticky-nav-height", (headerBox.bottom-navBox.top)+"px");
}
updateHeaderOffsets();
const headerObserver=new ResizeObserver(updateHeaderOffsets);
headerObserver.observe(header);
headerObserver.observe(navigation);

const menu=document.querySelector(".project-menu");
document.addEventListener("click",e=>{
  if(!menu.contains(e.target)||e.target.closest(".project-links a"))menu.open=false;
  const btn=e.target.closest("[data-film]");
  if(btn && tuneById.has(btn.dataset.film))openCinema(tuneById.get(btn.dataset.film));
});
menu.addEventListener("keydown",e=>{if(e.key==="Escape"){menu.open=false;menu.querySelector("summary").focus()}});

const routes={home:renderHome,watch:showGuide,games:fullGameFinder,archives:renderArchives};
let navigationId=0;
function navigate(moveFocus=false) {
  const hash=location.hash.slice(1);
  if(hash==="main" && main.querySelector("#page-title"))return;
  const thisNavigation=++navigationId;
  const [raw,slug]=hash.split("/");
  const route=raw==="catalogues"?"archives":raw==="gameplay"?"watch":raw;
  const isGame=route==="game" && Object.hasOwn(games,slug);
  const legacyGame=hash.startsWith("game-")?hash.slice(5):null;
  const page=isGame||legacyGame?"games":Object.hasOwn(routes,route)?route:"home";
  displayOnTV=false;
  if(theater.open)theater.close();
  disposePlayer();menu.open=false;
  const legacySections={omni:"get-playing",play:"get-playing","apple-bridge":"get-playing",histories:"workbench",about:"site-about"};
  const section=["bridges","tools","ripple","get-playing"].includes(route)?route:Object.hasOwn(legacySections,route)?legacySections[route]:null;
  document.querySelectorAll("[data-nav]").forEach(a=>{
    if(a.dataset.nav===page)a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  function finish(){
    const heading=main.querySelector("#page-title");
    document.title=page==="home"?"Wakkatobakka · Old phone games on Android":heading.textContent+" · Wakkatobakka";
    if(section){
      const target=document.getElementById(section);
      target.focus({preventScroll:true});target.scrollIntoView({block:"start"});return;
    }
    if(moveFocus){heading.tabIndex=-1;heading.focus({preventScroll:true});window.scrollTo(0,0);}
  }
  if(isGame || legacyGame){
    const show=rows=>{
      if(thisNavigation!==navigationId)return;
      const row=rows.find(g=>legacyGame?g.id===legacyGame:catalogPages[g.id]===slug);
      const feature=isGame?slug:catalogPages[legacyGame];
      if(row) publicGamePage(row);
      else if(feature && Object.hasOwn(games,feature))renderGame(feature);
      else fullGameFinder();
      finish();
    };
    if(publicRoster.length || (isGame && games[slug].status!=="In Omni Player"))show(publicRoster);
    else {
      main.innerHTML='<p class="section" role="status">Looking up the game…</p>';
      getRoster().then(show);
    }
  }else{
    routes[page]();
    finish();
  }
}

window.addEventListener("hashchange",() => navigate(true));
document.querySelector(".skip").addEventListener("click",event => {
  event.preventDefault();
  main.focus();
});
navigate();
