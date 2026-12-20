"use strict";
const images = window.WakkaAssets.images;
const site = "https://wakkatobakka.github.io/";
const github = "https://github.com/Wakkatobakka/";
const histories = site + "bridges-before-you-played-them/";
const atlusArchive = site + "atlus-flip-phone-archive/";
const omni = github + "Omni-Player/releases";
const apple = github + "Apple-Bridge/releases";
const guide = github + "Omni-Player/blob/main/GAME_GUIDE.md";
const channel = "https://www.youtube.com/@MegaCollegedropout";

const games = {
  dirge: {title:"Dirge of Cerberus: Lost Episode", platform:"DoJa", status:"In Omni Player", image:"dirge", position:"center 47%", standalone:github+"Dirge-Bridge/releases/tag/v0.3.8", standaloneLabel:"Get Dirge Bridge", history:histories+"stories/dirge/index.html",
    intro:"The flip-phone Final Fantasy VII game that started Omni Player.",
    storyTitle:"The first bridge",
    story:"This started with getting Vincent onto my phone. The work on sound, aim and controls eventually made its way into Omni Player. The standalone bridge now imports the complete English game ZIP on Android.",
    credits:"English patch and preservation work by TurquoiseHammer, Yuvi, Odysseus, Shinra Archaeology, and the Keitai preservation community."},
  snow: {title:"Final Fantasy VII Snowboarding", platform:"DoJa", status:"In Omni Player", image:"snow", position:"center 64%", standalone:github+"FFVII-Snowboarding-Bridge", standaloneLabel:"Get Snowboarding Bridge", history:histories+"stories/ffvii-snowboarding/",
    intro:"Cloud’s flip-phone downhill run, back on Android.",
    storyTitle:"Cloud was upside down",
    story:"The first time the rider showed up, I was looking out from inside Cloud’s chest. Once Cloud fit on the screen, he and the entire course were upside down. The bridge history follows the fixes and how the original keypad changed the way the game felt to play."},
  dxv: {title:"Devil May Cry: Dante × Vergil", platform:"BREW", status:"In Omni Player", image:"guide--U2AGsdV8rQ",
    intro:"The English edition of Dante’s old BREW phone game runs in Omni Player.",
    storyTitle:"Music and effects in the same fight",
    story:"The original game gives you separate music and sound-effect options. Open the gameplay menu and tap Music + Effects to hear both together. Omni keeps the game’s original keypad available alongside editable touch controls."},
  kh: {title:"Kingdom Hearts coded", platform:"DoCoMo STAR", status:"In Omni Player", image:"kh", position:"center 43%",
    intro:"The original DoCoMo game runs in Omni Player with local saves and a growing English patch.",
    storyTitle:"From the reveal to Wonderland",
    story:"The reveal shows the game running on Android. The Wonderland follow-up is where the boxes got the better of me. The English overlay covers menus, much of the early story, and four original movies. More story text still needs translating.",
    credits:"Recovery by Yuvi and the Keitai team, with desktop STAR support by the openDoJa contributors. Omni’s partial English overlay is independent and heavily AI-assisted."},
  franken: {title:"Resident Evil: Genesis", platform:"BREW", status:"In Omni Player", image:"franken", position:"center 24%", history:histories+"stories/resident-evil-genesis/index.html",
    intro:"I got flip-phone Resident Evil running. Then I let AI play it.",
    storyTitle:"The Frankenphone experiment",
    story:"Genesis was already running on Android when I tried giving AI a turn. The video follows that experiment. The game itself is in Omni Player, and the bridge history goes back to the early work getting Jill through the mansion."},
  crash: {title:"Chokkan Crash Bandicoot", platform:"DoJa", status:"In Omni Player", image:"crash", intro:"A tilt-controlled Crash Bandicoot game made for Japanese flip phones."},
  deadshot: {title:"Devil May Cry: DeadShot", platform:"DoJa", status:"In Omni Player", image:"deadshot", standalone:github+"DeadShot-Bridge", standaloneLabel:"Get DeadShot Bridge", intro:"Dante’s flip-phone outing, with a standalone Android bridge."},
  rush: {title:"Mega Man: Rush Marine", platform:"BREW", status:"In Omni Player", image:"rush", standalone:github+"Rush-Marine-Bridge", standaloneLabel:"Get Rush Marine Bridge", intro:"Mega Man’s underwater BREW game on Android."},
  re4: {title:"Resident Evil 4", platform:"Zeebo", status:"In Omni Player", image:"re4", history:histories+"stories/re4-zeebo/", intro:"The Zeebo edition led to one of my favorite bugs. Leon’s gun and knife showed up. Leon took his time."},
  blue: {aliases:['reBlue','re:Blue'],title:"Blue Dragon", platform:"Xbox 360", status:"Prototype", image:"blue", intro:"An early re:Blue Android test. The project stalled when the files got too big to move around reliably."},
  aigis: {aliases:['P3 Aigis','Persona 3 Aegis'],title:"Persona 3 Aigis: The First Mission", platform:"Windows", status:"Private test", image:"aigis", atlusRecord:"persona-3-aigis", intro:"A private Android test of G-MODE’s PC release of the feature-phone game."},
  dds: {aliases:['A Test Server','ATS','DDS A Test Server'],title:"Digital Devil Saga: A’s TEST Server", platform:"Windows", status:"Private test", image:"dds", atlusRecord:"dds-as-test-server", intro:"A private Android test of G-MODE’s PC release of the feature-phone game."},
  bioshock: {title:"BioShock 3D", platform:"BREW", status:"In Omni Player", image:"bioshock", intro:"Getting the keypad-phone BioShock running got my phone hot enough to break out a baby thermometer."},
  mgs: {title:"Metal Gear Solid Mobile", platform:"BREW", status:"In Omni Player", image:"mgs", intro:"Snake’s BREW outing on Android."},
  silent: {title:"Silent Hill: The Escape", platform:"iPhone", status:"In Omni Player", image:"silent", appleBridge:true, intro:"The original iPhone Silent Hill running on Android."},
  mass: {title:"Mass Effect Galaxy", platform:"iPhone", status:"In Omni Player", image:"mass", appleBridge:true, intro:"Jacob’s worst vacation, back on a phone."}
};

const releaseTrailer = {"game":"kh","title":"Kingdom Hearts coded · Widescreen release trailer","type":"Trailers","id":"nFG_Unwg1bk","short":false,"image":"kh-release-wide-poster","original":"The Original Kingdom Hearts coded Is Playable on Android | Omni Player Release Trailer"};

const videos = [
  releaseTrailer,
  {game:"dirge", title:"The FFVII game that started Omni Player", type:"Trailers", id:"hhzvpXt2kao", short:true, image:"dirge"},
  {game:"snow", title:"One More Runnnnnn", type:"Trailers", id:"Se1uP3ZUs40", short:true, image:"snow"},
  {game:"kh", title:"The original DoCoMo game reveal", type:"Trailers", id:"dPZ6zoHT-WA", image:"kh"},
  {game:"kh", title:"We made it to Wonderland!", type:"Recovery updates", id:"4jylYPDnLgI", image:"wonderland"},
  {game:"franken", title:"I let AI play flip-phone Resident Evil", type:"Experiments", id:"xKuoBfHXNCY", short:true, image:"franken"},
  {game:"crash", title:"There’s a Bandicoot in my phone!", type:"Trailers", id:"AcMB9PCj3J0", short:true, image:"crash"},
  {game:"deadshot", title:"DeadShot and the skull hiding in 84 KB", type:"Trailers", id:"9F-HklxoYas", short:true, image:"deadshot"},
  {game:"aigis", title:"Persona 3 Aigis on my phone?!", type:"Recovery updates", id:"YUXIU2nGb9s", short:true, image:"aigis"},
  {game:"dds", title:"Digital Devil Saga’s phone game on Android", type:"Recovery updates", id:"BEQvQ-I0n0c", short:true, image:"dds"},
  {game:"blue", title:"Blue Dragon · re:Blue on Android", type:"Experiments", id:"TnFL-oFwJQY", image:"blue"},
  {game:"bioshock", title:"BioShock 3D and the baby thermometer", type:"Experiments", id:"lL1UvIxH71g", short:true, image:"bioshock"},
  {game:"re4", title:"Where’s Leon?", type:"Recovery updates", id:"YiLV4_EZxNs", short:true, image:"re4"},
  {game:"mgs", title:"Getting Metal Gear Solid Mobile running", type:"Recovery updates", id:"g0zmNJ3liw0", short:true, image:"mgs"},
  {game:"silent", title:"Original iPhone gameplay", type:"Gameplay", id:"sPquqyoINBo", short:true, image:"silent"},
  {game:"mass", title:"Jacob’s worst vacation", type:"Gameplay", id:"I2JLGskwcUw", short:true, image:"mass"}
];

const hybridData=window.WakkaAssets;
videos.push(...hybridData.videos);
for(const [, ,id,url] of hybridData.bridges) {
  const v=videos.find(v=>v.id===id);
  if(v?.game)games[v.game].standalone=url;
}
const archiveLinks = [
  ["DoJa","Japanese i-appli games","doja-archive/"],
  ["Qualcomm BREW","Carrier games for keypad phones","qualcomm-brew-archive/"],
  ["J2ME","Java games for keypad phones","j2me-archive/"],
  ["Zeebo","Tectoy’s download-only console","zeebo-archive/"],
  ["ExEn","In-Fusio’s early phone games","exen-game-archive/"],
  ["N-Gage","Nokia’s game deck and mobile service","ngage-archive/"]
];

const main = document.querySelector("#main");
const offsiteMark = "";
const isOffsite = url => /^https?:\/\//.test(url) && new URL(url).origin !== "https://wakkatobakka.github.io";
const link = (url, label, style = "") => `<a class="btn ${style}" href="${url}">${label}${isOffsite(url) ? " " + offsiteMark : ""}</a>`;
const external = (url, label, style = "") => `<a class="btn ${style}" href="${url}" target="_blank" rel="noopener">${label} ${offsiteMark}</a>`;

const videoUrl = video => `https://www.youtube.com/${video.short ? "shorts/" : "watch?v="}${video.id}`;
const gameEntries = Object.entries(games);
const image = (key, position = "center", eager = false) => `<img src="${images[key]}" alt="" style="--position:${position}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const tag = status => `<span class="tag ${status.includes("test") || status === "In development" ? "test" : status === "Prototype" ? "prototype" : ""}">${status}</span>`;
const filmTrigger=(video,title=video.title)=>tuneById.has(video.id)
  ? `<button type="button" class="film-button" data-film="${video.id}">${title}</button>`
  : `<a href="${videoUrl(video)}" target="_blank" rel="noopener">${title} ${offsiteMark}</a>`;
const videoLink=(video,position,eager=false)=>{
  const local=tuneById.has(video.id);
  const body=image(video.image,position,eager)
    + '<span class="video-preview-fallback" aria-hidden="true" hidden>Preview unavailable</span>'
    + '<span class="play" aria-hidden="true"><span class="play-icon"></span></span>';
  return local
    ? `<button type="button" class="photo film-button" data-film="${video.id}" aria-label="Play ${tuneById.get(video.id).title}">${body}</button>`
    : `<a class="photo" href="${videoUrl(video)}" aria-label="Watch ${video.title} on YouTube" target="_blank" rel="noopener">${body}</a>`;
};
const videoCard=(video,eager=false)=>{
  const g=games[video.game];
  const detail=g?`<a href="${gameUrl(video.game)}">${g.title}</a>`:`<p>${video.series}</p>`;
  const info=g?g.platform:video.status;
  const youtube=tuneById.get(video.id)?.youtube;
  const shortLink=youtube
    ? `<a href="${youtube}" target="_blank" rel="noopener">Watch on YouTube${video.short?" Shorts":""}</a>`
    : "";
  return `<article class="card">${videoLink(video,video.image===g?.image?g.position:"center",eager)}
  <div class="card-copy"><p class="meta">${video.type} · ${info}</p><h3>${filmTrigger(video)}</h3>${detail}${shortLink}</div></article>`;
};
const feature = (video, title, cta, position) => `
  <figure class="feature">
    ${videoLink(video, position, true)}
    <figcaption><div><p class="meta">${title}</p><div class="feature-title">${games[video.game].title}</div></div>${cta}</figcaption>
  </figure>`;

const appleGuide=github+'Apple-Bridge/blob/main/GAME_GUIDE.md';
const catalogPages={
  'kingdom-hearts-coded':'kh','devil-may-cry-dante-x-vergil':'dxv','dirge-of-cerberus-lost-episode':'dirge','final-fantasy-vii-snowboarding':'snow','resident-evil-genesis':'franken','chokkan-crash':'crash','deadshot':'deadshot','mega-man-rush-marine':'rush','resident-evil-4':'re4','bioshock-3d':'bioshock','metal-gear-solid-mobile':'mgs','silent-hill-the-escape':'silent','mass-effect-galaxy':'mass'
};
const idBySlug=Object.fromEntries(Object.entries(catalogPages).map(([id,slug])=>[slug,id]));
const gameUrl=slug=>Object.hasOwn(idBySlug,slug)?'#game-'+idBySlug[slug]:'#game/'+slug;
function el(tagName,content,cls){
  const node=document.createElement(tagName);if(content!=null)node.textContent=content;if(cls)node.className=cls;return node;
}
function safeLink(url,caption,cls){
  const anchor=el('a',caption,cls);
  try{
    const u=new URL(url);
    if(u.protocol==='https:'){
      anchor.href=u.href;
      if(isOffsite(u.href))anchor.insertAdjacentHTML('beforeend',' '+offsiteMark);
    }
  }catch{}
  return anchor;
}
function rosterActions(row){
  const sect=el('section',null,'section roster-info');
  sect.append(el('h2','Files & setup'));
  const fields=el('dl');
  for(const [name,value] of [['Edition',row.edition],['Game files',row.files],['Source',row.source],['Source notes',row.sourceStatus],['Load in Omni',row.instructions],['Credits',row.credits]]){
    if(!value)continue;
    fields.append(el('dt',name));
    const dd=el('dd');let end=0;
    for(const match of value.matchAll(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|`([^`]+)`/g)){
      dd.append(value.slice(end,match.index),match[3]!==undefined?el('code',match[3]):safeLink(match[2],match[1]));end=match.index+match[0].length;
    }
    dd.append(value.slice(end));fields.append(dd);
  }
  sect.append(fields);
  if(row.id==='ddr-sa')sect.insertAdjacentHTML('beforeend',"\u003cdl>\n  \u003cdiv class=\"ddr-track-packs\">\n    \u003cdt>Optional track packs\u003c/dt>\n    \u003cdd>\n      \u003cul>\n        \u003cli>\u003ca href=\"https://wakkatobakka.github.io/assets/DDR_SA_Expansion_01_v1.0.zip\" download>Expansion 01 (.zip)\u003c/a>\n          \u003cspan>Bit Parade, Golden Hour, Magnet Crush, and Redline Relay\u003c/span>\n        \u003c/li>\n        \u003cli>\u003ca href=\"https://wakkatobakka.github.io/assets/DDR_SA_Side_B_Voltage_Track_Pack_v1.0.zip\" download>Side B / Voltage (.zip)\u003c/a>\n          \u003cspan>Side B at 2 AM and Voltage Breaker\u003c/span>\n        \u003c/li>\n      \u003c/ul>\n      \u003cp>Open DDR SA in Omni Player, tap \u003cstrong>Import ZIP\u003c/strong>, and choose the downloaded pack.\u003c/p>\n    \u003c/dd>\n  \u003c/div>\n\u003c/dl>");
  sect.append(safeLink(row.guideUrl,row.guideUrl.startsWith(appleGuide)?'Apple Bridge guide':'Omni game guide','btn'));
  if(row.appleGuideUrl)sect.append(safeLink(row.appleGuideUrl,'Apple Bridge guide','btn'));
  return sect;
}
function publicGamePage(row){
  const feature=catalogPages[row.id];
  if(feature){renderGame(feature);}
  else{
    main.replaceChildren();
    const head=el('section',null,'page-head');
    head.append(el('p',row.platforms.join(' / '),'eyebrow'));
    const h=el('h1',row.title);h.id='page-title';head.append(h);
    if(row.blurb)head.append(el('p',row.blurb));
    const actions=el('div',null,'actions');
    actions.innerHTML=link('#games','All games')+link(omni,'Get Omni Player','lime')
      +(row.platforms.includes('iPhone')?link(apple,'Get Apple Bridge'):'');
    head.append(actions);main.append(head);
  }
  main.append(rosterActions(row));
}
const standaloneBadge = game => game?.standalone ? 'Standalone app available' : '';
function catalogBadge(game) {
  if (!game) return '';
  if (game.status !== 'In Omni Player') return game.status;
  return standaloneBadge(game) || 'Featured game page';
}

// One catalog feeds the finder, stable game links, setup notes and the README count.
let publicRoster = null;
let catalogRequest;
function getRoster() {
  if (publicRoster) return Promise.resolve(publicRoster);
  if (!catalogRequest) {
    catalogRequest = fetch('assets/omni-catalog.json', {cache:'no-cache'})
      .then(response => {
        if (!response.ok) throw Error('Catalog unavailable');
        return response.json();
      }).then(({games:rows}) => {
        if (!Array.isArray(rows) || !rows.length || !rows.every(row =>
          typeof row.id === 'string' && typeof row.title === 'string' && Array.isArray(row.platforms)
        )) throw Error('Invalid catalog');
        publicRoster = rows;
        return rows;
      }).catch(error => { catalogRequest = null; throw error });
  }
  return catalogRequest;
}
function fold(text) {
  return String(text ?? '').normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'')
    .replace(/×/g,'x').replace(/[’'‘]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}
function searchIndex(...fields) {
  const words = fields.filter(Boolean).map(fold);
  return {full:words.join(' '), compact:words.map(s=>s.replaceAll(' ','')).join(' ')};
}
function matchesSearch(index,query) {
  const value=fold(query);
  if(!value) return true;
  return index.compact.includes(value.replaceAll(' ','')) ||
    value.split(' ').every(t=>index.full.includes(t));
}
function replaceRoute(route,values={}) {
  const params=new URLSearchParams();
  for(const [key,val] of Object.entries(values)) if(val)params.set(key,val);
  const hash='#'+route+(params.size?'?'+params.toString():'');
  if (hash!==location.hash) history.replaceState(history.state,'',hash);
}
function fullGameFinder(params=new URLSearchParams()) {
  main.innerHTML=`<section class="page-head"><h1 id="page-title">Find a game</h1><p>Find the files you need, how to load them and what’s playable on Android.</p></section>
    <div class="search-row"><label>Search games<input id="game-search" type="search" placeholder="Title, edition or filename" autocomplete="off"></label><label>Platform<select id="platform"><option value="">All platforms</option></select></label></div>
    <div class="game-availability">
      <label><input type="checkbox" id="public-releases"> Public releases only</label>
      <p class="count">Omni Player supports every public release here. You can also play the iPhone editions in Apple Bridge.</p>
    </div>
    <div class="results-summary"><p class="count" role="status" id="game-count"></p><button type="button" class="text-link" id="game-clear" hidden>Clear filters</button></div>
    <ul class="results" id="game-results"></ul><div class="catalog-note">${link(guide,'Omni game guide')} ${link(appleGuide,'Apple Bridge guide')}</div>`;
  const search=$id('game-search'),platform=$id('platform'),list=$id('game-results'),count=$id('game-count');
  const publicOnly=$id('public-releases'),clear=$id('game-clear');
  const present=new Set(publicRoster.map(g=>catalogPages[g.id]).filter(Boolean));
  const rows=publicRoster.map(row=>{
    const g=games[catalogPages[row.id]];
    return {
      title:g?.title||row.title,platforms:row.platforms,public:true,badge:catalogBadge(g),
      url:'#game-'+row.id, index:searchIndex(row.title,g?.title,row.id,row.files,row.edition,...row.platforms,...(row.aliases||[]))
    };
  });
  for(const [slug,g] of gameEntries) if(!present.has(slug)){
    rows.push({title:g.title,platforms:[g.platform],public:false,badge:catalogBadge(g),url:gameUrl(slug),
      index:searchIndex(g.title,g.platform,slug,...(g.aliases||[]))});
  }
  rows.sort((a,b)=>a.title.localeCompare(b.title));
  const platforms=[...new Set(rows.flatMap(g=>g.platforms))].sort();
  for(const p of platforms)platform.add(new Option(p,p));
  if(platforms.includes(params.get('platform')))platform.value=params.get('platform');
  search.value=params.get('q')||'';
  publicOnly.checked=params.get('public')==='1';
  function refresh(){
    const q=search.value.trim();
    replaceRoute('games',{q,platform:platform.value,public:publicOnly.checked?'1':''});
    clear.hidden=!(q||platform.value||publicOnly.checked);
    const hits=rows.filter(g=>(!publicOnly.checked||g.public)&&(!platform.value||g.platforms.includes(platform.value))&&matchesSearch(g.index,q));
    list.replaceChildren(...hits.map(g=>{
      const li=el('li'),a=el('a',null,'result'),title=el('span');
      a.href=g.url;
      title.append(el('strong',g.title),el('span',g.platforms.join(' / '),'meta'));
      a.append(title);
      if(g.badge)a.append(el('span',g.badge,g.public?'tag':'tag test'));
      li.append(a);
      return li;
    }));
    count.textContent=hits.length?hits.length+(hits.length===1?' catalog entry':' catalog entries'):'No matches. Try another title or clear the filters.';
  }
  clear.onclick=()=>{search.value='';platform.value='';publicOnly.checked=false;refresh();search.focus()};
  search.oninput=platform.onchange=publicOnly.onchange=refresh;
  refresh();
}
function renderGame(slug) {
  const game = games[slug];
  const matches = videos.filter(video => video.game === slug);
  const first = matches[0];
  const film = tuneById.get(first?.id);
  const videoLabel = film ? "Wakka TV" : first?.type === "Trailers" ? "Watch the trailer" : "On YouTube";
  const visual = first
    ? feature(
        first,
        first === releaseTrailer ? "Release trailer" : videoLabel,
        film
          ? `<button type="button" class="btn link" data-film="${first.id}">${first.type === "Trailers" ? "Play trailer" : "Play film"}</button>`
          : external(videoUrl(first),"Watch video","link"),
        game.position,
      )
    : `<figure class="feature"><div class="photo">${image(game.image,game.position,true)}</div></figure>`;
  const install = game.status === "In Omni Player" ? link(omni,"Get Omni Player","lime") : "";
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
          ${gameActions ? `<div class="actions">${gameActions}</div>` : ""}
        </div>
        ${visual}
      </div>
    </section>
    ${story || install || credit ? `
      <section class="section story">
        ${story}
        <aside class="mini"><h3>${install ? "Playing on Android" : "Credits"}</h3>
          ${install ? "<p>Bring your original game files and follow the setup for the app you choose.</p>" : ""}
          ${credit}
        </aside>
      </section>` : ""}
    ${more.length ? `<section class="section"><div class="section-head"><h2>More videos</h2></div><div class="grid">${more.map(video=>videoCard(video)).join("")}</div></section>` : ""}`;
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
      <article class="mini"><h3 id="histories" tabindex="-1">Bridges Before You Played Them</h3><p>Build histories, screenshots, and the receipts behind the fixes.</p>${link(histories,"Read the histories")}</article>
      <article class="mini"><h3>Wakka’s Playthroughs</h3><p>Checkpoints from Omni Player and Apple Bridge.</p>${link(site+"playthroughs/","Read the playthroughs")}</article>
    </section>`;
}

const channels = [
  ["dirge","Dirge","The game that started Omni","dirge-screen","hhzvpXt2kao","One More Fight"],
  ["snow","Snowboarding","Public bridge · DoJa","snow-art","Se1uP3ZUs40","One More Run"],
  ["rush","Rush Marine","Public bridge · BREW","rush-hero","HUnA4XdTDsU","I Lost Mega Man’s Dog"],
  ["deadshot","DeadShot","Public bridge · DoJa","deadshot","9F-HklxoYas","The Skull Hiding in 84 KB"],
  ["kh","KH coded","In Omni Player · DoCoMo STAR","kh-screen","4jylYPDnLgI","Next Stop, Wonderland"],
  ["franken","Frankenphone","Experiment · BREW","franken-art","xKuoBfHXNCY","Frankenphone"],
  ["blue","re:Blue","Android test build · 1:02","blue","TnFL-oFwJQY","re:Blue on Android"]
].map(([game,short,caption,poster,id,title,movie])=>{
  const upload=videos.find(v=>v.id===id);
  return {game,short,caption,poster,id,title,movie,youtube:videoUrl(upload),vertical:!!upload.short};
});
channels.unshift({
  game: releaseTrailer.game,
  short: "Coded trailer",
  caption: "Omni Player 0.6.2 · Widescreen trailer",
  poster: releaseTrailer.image,
  id: releaseTrailer.id,
  title: releaseTrailer.title,
  movie: "kh-release-wide",
  youtube: videoUrl(releaseTrailer),
});
const tuneById = new Map(channels.map(c=>[c.id,c]));
const theater = document.querySelector("#cinema");
let selectedChannel = 0;
let returnFocus = null;
let displayOnTV = false;
let screenPlayer = null;

function getMovie(slug){return "assets/wakka-tv/"+slug+".mp4?v=3";}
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
  if(c.youtube) {
    youtubeLink.href=c.youtube;
    youtubeLink.textContent=c.vertical?"YouTube Short":"Watch on YouTube";
  }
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
    <figcaption class="tv-caption"><div aria-live="polite"><p id="tv-label" class="meta"></p><strong id="tv-title"></strong></div><div class="tv-caption-actions"><button type="button" class="tv-expand" id="tv-expand" hidden>Expand player</button><a class="btn link" id="tv-youtube" target="_blank" rel="noopener">YouTube</a><a class="btn link" id="tv-game">Game page</a></div></figcaption>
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
    document.querySelector("#tv-youtube").href=c.youtube;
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
    <div><h2 id="tools" tabindex="-1">Tools I built</h2><div class="tool-list"><a href="#cutting-room/studio"><strong>Omni Studio</strong><small>See how I set up shots and direct scenes inside old games.</small></a>${hybridData.tools.map(([name,desc,url])=>`<a href="${url}"><strong>${name} ${isOffsite(url) ? offsiteMark : ""}</strong><small>${desc}</small></a>`).join("")}</div></div>
    <article class="ripple-box"><p class="meta">The living archive</p><h2 id="ripple" tabindex="-1">RIPPLE</h2><p>Cosmic horror, weird humor, and occasional kindness. A fictional world told through incident reports, correspondence, and stories, written by Wakka with AI.</p><div class="actions">${link(site+"ripple/","Read the records")}${link(site+"ripple/records/the-bound.html","The Bound","link")}</div></article>
  </section>
  <section class="section"><h2 id="site-about" tabindex="-1">About Wakka</h2><p class="lede">I get old phone games running on Android, then use them to make films. I use AI extensively to build the bridges and filmmaking tools, and I test them on my phone. The game pages and guides credit the people who recovered, translated, and kept the originals playable.</p><div class="actions">${link("#films","My films")}${link(histories,"Bridge histories")}</div></section>`;
}
main.addEventListener("error", event => {
  if (!(event.target instanceof HTMLImageElement)) return;
  const fallback = event.target.parentElement.querySelector(".video-preview-fallback");
  if (!fallback) return;
  event.target.hidden = true;
  fallback.hidden = false;
}, true);


document.addEventListener('click',e=>{const trigger=e.target.closest('[data-film]');if(trigger&&tuneById.has(trigger.dataset.film)) openCinema(tuneById.get(trigger.dataset.film))})
