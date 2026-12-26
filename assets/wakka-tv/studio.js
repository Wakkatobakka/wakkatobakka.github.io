'use strict';
const $id=id=>document.getElementById(id), qs=(s,root=document)=>root.querySelector(s);
const shapes={
play:'<path fill="currentColor" stroke="none" d="M5 3.68c0-1.4 1.34-2 2.44-1.36l13 8.32a1.6 1.6 0 0 1 0 2.72l-13 8.32C6.34 22.32 5 21.72 5 20.32Z"/>',
pause:'<path stroke-width="5" stroke-linecap="butt" d="M7.5 3v18M16.5 3v18"/>',
pad:'<path d="M7 5h10q3 0 4 5l1 6c.6 4-2 5-4 3l-3-3H9l-3 3c-2 2-4.6 1-4-3l1-6q1-5 4-5Z"/><path d="M5 10.5h5m-2.5-2.4v4.8m7.3-1.5h.2m2.2-2.4h.2"/>',
clap:'<path d="m2 7 18.7-4.6L22 7 3 11.5Zm1 4.5H22v9H3ZM6.7 6l3.5 3.6m3-5.2 3.5 3.4"/>',
film:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M6 3v18M18 3v18M2 8h4m-4 8h4m12 0h4m-4-8h4M6 12h12"/>',
tv:'<rect x="2" y="5" width="20" height="14" rx="2.6"/><path d="M16 5v14m3-10v1m0 3v1M6 21h1m10 0h1M8 1l4 4 4-4"/>',
orbit:'<path d="M13.5 6C18.4 6.1 22 8.4 22 11.6S17.5 17 12 17s-10-2.2-10-5.4C2 9.7 4.3 7.8 7.5 7M10 14l3.5 3-3.5 3"/><circle cx="11" cy="8" r="3"/>',
camera:'<rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 10 6-4v12l-6-4Z"/>',
sound:'<path stroke-width="2.25" d="M2 10v4m4-7v10m4-14v18m4-14v10m4-12v14m4-9v4"/>',
frame:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M8 5v14M16 5v14M2 9h6m8 0h6M2 15h6m8 0h6"/>',
grid:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>',
prev:'<path d="M7 5v14M18 6l-8 6 8 6Z" fill="currentColor"/>',next:'<path d="M17 5v14M6 6l8 6-8 6Z" fill="currentColor"/>',
close:'<path d="M5 5l14 14M19 5 5 19"/>',
reset:'<path d="M4 10a8.5 8.5 0 1 1 .5 6.2M4 4v6h6"/>',
photo:'<path d="M2 7h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13" r="4"/>',
chat:'<path d="M20.5 11.2c0 4.7-3.8 8.1-8.7 8.1-1.3 0-2.5-.2-3.6-.7L3 20.8l1.6-5a7.7 7.7 0 0 1-1.4-4.6c0-4.6 3.8-8 8.6-8s8.7 3.4 8.7 8Z"/><path d="M8 11.2h.1m3.7 0h.1m3.7 0h.1" stroke-width="2.4"/>',
expand:'<path d="M3 9V3h6M15 3h6v6M3 15v6h6m6 0h6v-6"/>',
search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5.5 5.5"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>',
menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
mute:'<path d="M11 4 5 9H2v6h3l6 5ZM16 9l6 6m-6 0 6-6"/>',volume:'<path d="M11 4 5 9H2v6h3l6 5ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',
timer:'<path d="M12 3v1m0 8 4-5"/><circle cx="12" cy="12" r="9"/>'
};
function icon(name,sz=21){return `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${shapes[name]||''}</svg>`}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const still=(n,alt='',eager=false)=>`<img alt="${esc(alt)}" src="assets/wakka-tv/film-${n}.webp" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
const works={
boundary:{title:'The Boundary',source:'Dirge of Cerberus',game:'Dirge of Cerberus: Lost Episode',time:'1:17',type:'Short films',genre:'Machinima',image:'portrait',gameid:'dirge-of-cerberus-lost-episode',caption:true,desc:'Vincent Valentine has been playing the opening level for years. Then he hears somebody talking about him.',note:'I wanted it to start exactly the way I play it on my phone. Once Vincent hears the narrator, the HUD disappears and the camera is free to follow him. Even the finger he uses to press Play got its own revision.',lab:'frame'},
dead:{title:'The Other Side',source:'Dead Space',time:'1:18',type:'Short films',genre:'Psychological horror',gameid:'dead-space',caption:true,desc:'Vandal reaches the Crossover Tube. Two quick knocks. A pause. One more.',note:'The camera stays behind Vandal. A pattern of knocks repeats 39.5 seconds later. By then you’ve seen enough of the corridor to hear it differently.',lab:'mix'},
bay:{title:'Oversize Load',source:'Bridge Bay',time:'1:34',type:'Trailers',genre:'Apple Bridge showcase',gameid:'gta-vice-city',desc:'A truck has to get Vice City into the Apple Bridge library. There’s a small problem with the clearance.',note:'The game icons became cargo, the catalog became a highway and the phone screen became a very large delivery. The archway is just narrow enough to make rotating the screen useful.',lab:'frame'},
sora:{title:'One Lock, Two Keys',source:'Sora vs. Sora',game:'Kingdom Hearts coded & V CAST',time:'0:45',file:'sora-replay',type:'Action',genre:'Replay cut · Crossover fight',portrait:true,gameid:'kingdom-hearts-coded',desc:'Two mobile versions of Sora. One keyhole. Only one of them has a third dimension.',note:'The coded sprite changes its pose as the camera moves. The V CAST model turns in real 3D. The replay at 0:39 cuts to a second camera. Watch how far the ice extends behind the gate.',lab:'camera'},
return:{title:'Return Fire',source:'Vandal vs. Vincent',time:'0:24',type:'Action',genre:'Widescreen fight',desc:'Vincent has a three-barreled gun. Vandal has kinesis. A crate gets caught in the middle.',note:'The trick was making weight, momentum and the direction of each hit carry across the cuts. At 60 frames a second you can step through the exchange one shot at a time.',lab:'frame'},
ats:{title:'A’s TEST Server',source:'Digital Devil Saga',time:'1:08',gamehref:'#game/dds',type:'Trailers',genre:'Game trailer',desc:'An independent cinematic trailer for the mobile story of Serph and Sera.',note:'The choice cursor appears twice. The first time, Serph is deciding whether to attack. The second time, he tells Sera his name.'},
waltz:{title:'Three-Barrel Waltz',source:'Sounds of Preservation',time:'0:36',type:'Music',genre:'Track 10 · Dirge of Cerberus',gameid:'dirge-of-cerberus-lost-episode',portrait:true,desc:'A waltz built from the shots, footsteps, reloads and pickups in Lost Episode.',note:'Listen for the reload on the beat. The rows under the game show where each sampled sound lands.'},
faith:{title:'low_res_faith',source:'Mirror’s Edge',type:'Trailers',genre:'Case 00 · Series trailer',time:'1:20',gameid:'mirrors-edge',desc:'A rooftop detective agency, a red telephone and a runner with a case to solve.',note:'This is the first look at a detective story staged in the mobile version of Mirror’s Edge. The rooftops stayed. The day job changed.'},
studio:{title:'On the set',source:'Omni Studio',time:'0:23',type:'Behind the scenes',genre:'Stage preview',desc:'A look at the snow course and the four Lost Episode sets in the Android editor.'},
junon:{title:'First shot',source:'Omni Studio',time:'0:27',type:'Behind the scenes',genre:'Blocking a scene',desc:'Place Vincent in Junon, give him a mark and let him look around.'},
hatch:{title:'Through the Hatch',source:'Omni Studio',time:'0:15',type:'Behind the scenes',genre:'Camera study',desc:'The same Crossover Tube set from The Other Side, seen from a different angle.',lab:'mix'}
};
// A release is tied to one cut. Local playback and YouTube-only titles stay distinct.
const playlists={
 films:'https://www.youtube.com/playlist?list=PLfp7flOxW4sU',
 music:'https://www.youtube.com/playlist?list=PLxOYIK1wy96nsWIlYIdyDbVDhQrM7RKSr'
};
works.fathoms={
 title:'40K Fathoms Under the Mantle',source:'Warhammer 40K',game:'Space Hulk',type:'Short films',
 genre:'Machinima',time:'2:03',youtubeOnly:true,
 desc:'A squad of Space Marines escorts a small tracked C.A.T. deeper and deeper into a Necron stronghold.',
 note:'The overhead view lets you follow the squad. Then the camera drops to the height of the C.A.T. and the same hallway looks a lot less forgiving.'
};
works.newsreel={
 title:'The Imperium Reports 200% Enemy Casualties',source:'Warhammer 40K',game:'Space Hulk',type:'Short films',
 genre:'Imperial newsreel · Short',time:'0:27',portrait:true,youtubeOnly:true,
 desc:'The Imperium has reviewed the mission footage. Its casualty figures are impressive.',
 note:'The short retells the descent in 40K Fathoms as an Imperial newsreel. Same mission, very different report.'
};
const uploads={
 boundary:{id:'onz18SVpCgk'},dead:{id:'6lvS5O315WY'},faith:{id:'6j7skYrxhcA'},
 sora:{id:'qWTYJZ15PHE',short:true},waltz:{id:'IAQIQF7Y7g0',short:true},
 fathoms:{id:'NHAK2OX-Or0'},newsreel:{id:'99C2e9QwwYs',short:true}
};
const mediaKey=n=>works[n].file||n;
const selected=['boundary','dead','bay','sora','fathoms','return','ats','faith','newsreel','waltz'];
const soundTracks=[
 ['Rapture in 4/4','BioShock 3D','zihCRB__wtc'],
 ['One Bar of Oxygen','Dead Space','ayzjfuswj-0'],
 ['Turnabout FM','Phoenix Wright: Ace Attorney','CpaChU37HmA'],
 ['Quarter-Circle Swing','Street Fighter IV','8jMpDC4R-yQ'],
 ['A Few Bolts Loose','Ratchet & Clank: Going Mobile','UKvMG8GyNqg'],
 ['Codec in D Minor','Metal Gear Solid Mobile','Wgg9fNeoT38'],
 ['Feeding Time','Mutant Alert','6sdESjAOckI'],
 ['Secret Mix','Kingdom Hearts V CAST','9dki_M08qRo'],
 ['Boot Loop','Rockman DASH','sXqN7JBKfsc'],
 [works.waltz.title,'Dirge of Cerberus: Lost Episode',uploads.waltz.id],
 ['Dearly Declined','Kingdom Hearts ringtone','NJjwfZhc-iY']
].map(([title,gameTitle,id],i)=>{
 const no=String(i+1).padStart(2,'0'),number=i===10?'Special':'Track '+no;
 return {title,gameTitle,id,short:true,number,type:'Sounds of Preservation',series:number+' · '+gameTitle,art:'sound-'+no,key:id===uploads.waltz.id?'waltz':null}
});
function musicShelf(){
 return `<section class="music-shelf" aria-labelledby="page-title"><div class="music-cap">
 <div><h1 id="page-title">Sounds of Preservation</h1><p>Ten tracks and a ringtone made from the sounds of old phone games.</p></div>
 <a class="text-link" href="${playlists.music}" target="_blank" rel="noopener">${icon('play',15)}Play the playlist</a></div>
 <div class="records">${soundTracks.map(t=>{
 const tag=t.key?'button':'a',act=t.key?'data-screen="waltz"':'href="'+videoUrl(t)+'" target="_blank" rel="noopener"';
 return `<${tag} class="record" ${act} aria-label="Play ${t.title}${t.key?'':' on YouTube'}"><span class="sleeve">${still(t.art)}<span class="play-disc">${icon('play',16)}</span></span><span class="kicker">${t.number}</span><strong>${t.title}</strong><small>${esc(t.gameTitle)}</small></${tag}>`
 }).join('')}</div></section>`
}
works.reel={title:'Wakka’s film reel',source:'Machinima & game capture',image:'spark',time:'0:45',type:'Showreel',genre:'Selected work'};
const modules={
camera:{id:'sora',title:'Sora vs. Sora',type:'360° camera',ico:'orbit',img:'coded',action:'Take the camera',line:'Orbit the sprite and the 3D model on the same stage.'},
mix:{id:'dead',title:'The Other Side',type:'Sound mixer',ico:'sound',img:'hatch',action:'Mix the scene',line:'Pull apart six tracks from the hatch scene in Dead Space.'},
frame:{id:'return',title:'Return Fire',type:'Frame by frame',ico:'frame',img:'two',action:'Step through the fight',line:'Slow the action down and catch the instant the shots turn.'}
};
const lablink=(n,f='')=>'#cutting-room/'+n+(n==='frame'&&f?'/'+f:'');
const filmLink=n=>'#films/'+n;
const post=n=>works[n].image||n;
function label(text){return `<div class="overline"><i class="stripes"></i>${text}</div>`}
function playBtn(n,txt='Play film',lime=true){return `<button class="btn ${lime?'lime':''}" data-screen="${n}">${icon('play',16)}${txt}</button>`}
function labBtn(n,f='',txt=''){return `<a class="btn" href="${lablink(n,f)}">${icon(modules[n].ico,21)}${txt||modules[n].action}</a>`}
function sectionTitle(title,target='',txt='View all',ico=''){return `<div class="title-row"><h2>${ico?icon(ico,34):''}${title}</h2>${target?`<a class="view-all" href="${target}">${icon('grid',16)}${txt}</a>`:''}</div>`}
function invite(){return `<aside class="invite"><div>${label('Open to paid projects and studio roles')}<h2>Have a game in mind?</h2><p>I’m interested in machinima, game capture, trailers and creative tools.</p></div><a class="btn lime" href="#work">${icon('chat')}Work with me</a></aside>`}
// The film page slugs predate the model catalog. Only match the same released work.
const modelForFilm={sora:'sora',dead:'dead',return:'return',boundary:'boundary',faith:'faith',ats:'ats',bay:'bridge',fathoms:'fathoms',newsreel:'news'};
const viewerRoot='assets/wakka-tv/model-select/v0.13.0/index.html';
const collections={
 models:{title:'Model Select',type:'360° viewer',ico:'orbit',img:'coded',line:'Explore the cast, props and sets from 21 films. Start with the two Soras.'},
 discoveries:{title:'Developer Discoveries',type:'Hidden rooms & tools',ico:'grid',img:'freakout',line:'Explore the Freakout Room and 26 more hidden environments and tools.'}
};
const featuredLabs={...collections,mix:modules.mix,frame:modules.frame};
function modelLab(kind,requested){
 const valid=s=>typeof s==='string'&&/^[a-z0-9_-]{1,44}$/.test(s);
 const key=valid(requested)?requested:'';
 const url=(section,id)=>viewerRoot+'#'+section+(id?'/'+id:'');
 const jump=(section,id,text)=>`<a class="text-link" href="#cutting-room/${section}/${id}">${text}</a>`;
 main.innerHTML=`<nav class="crumb viewer-title"><a href="#cutting-room">The Cutting Room</a><span>/</span><h1 id="page-title"></h1><button class="btn" id="full-cam">${icon('expand',18)}Expand</button></nav>
 <div class="viewer-stage" id="cam-host"><iframe id="orbit" title="Model Select and Developer Discoveries" allow="fullscreen"></iframe>
 <button id="leave-full" class="btn" aria-label="Exit expanded view">${icon('close',17)}Exit expanded view</button></div>
 <div class="toolrow viewer-links"><div id="viewer-links"></div><a id="own-view" class="text-link" target="_blank" rel="noopener">Open in a new tab</a></div>`;
 const frame=$id('orbit'),host=$id('cam-host'),title=$id('page-title');
 function reflect(section,id){
  const m=collections[section],finds=section==='discoveries';
  const film=Object.keys(modelForFilm).find(f=>modelForFilm[f]===id);
  title.textContent=m.title;
  document.title=m.title+' · Wakkatobakka';
  $id('own-view').href=url(section,id);
  $id('viewer-links').innerHTML=finds?
   (id?'<a class="text-link" href="#cutting-room/discoveries">All discoveries</a>':'')+
   (id==='lab'?'':jump('discoveries','lab','Freakout Room'))+
   (id==='catacombs'?'':jump('discoveries','catacombs','The Old Catacombs'))+
   (id==='blade'?'':jump('discoveries','blade','Director’s Eye')):
   (film?`<a class="text-link" href="${filmLink(film)}">${esc(works[film].title)}</a>`:'')+
   '<a class="text-link" href="#cutting-room/camera">Original Sora camera</a>'+
   (film&&['sora','return','dead','boundary','bay'].includes(film)?`<a class="text-link" href="${lablink('frame',film)}">Frame by frame</a>`:'');
 }
 function sync(e){
  if(e.source!==frame.contentWindow||e.origin!==location.origin||e.data?.viewer!=='model-select')return;
  const {section,entry}=e.data;
  if(!Object.hasOwn(collections,section)||(entry!==''&&!valid(entry)))return;
  const id=entry==='sora'?'':entry;
  replaceRoute('cutting-room/'+section+(id?'/'+id:''));
  reflect(section,entry);
 }
 function expand(state){
  host.classList.toggle('enlarged',state);document.body.classList.toggle('wide-open',state);
  if(state)$id('leave-full').focus({preventScroll:true});
  else $id('full-cam').focus({preventScroll:true});
 }
 const exit=e=>{if(e.key==='Escape'&&!e.defaultPrevented&&host.classList.contains('enlarged'))expand(false)};
 $id('full-cam').onclick=()=>expand(true);$id('leave-full').onclick=()=>expand(false);
 window.addEventListener('message',sync);document.addEventListener('keydown',exit);
 frame.onload=()=>{
  const doc=frame.contentDocument;
  if(!doc)return;
  doc.documentElement.setAttribute('data-embedded','');
  doc.addEventListener('keydown',exit);
 };
 reflect(kind,key);frame.src=url(kind,key);
 currentCleanup.dispose=()=>{
  window.removeEventListener('message',sync);document.removeEventListener('keydown',exit);
  document.body.classList.remove('wide-open');
 };
}

function labCards(){return `<div class="lab-grid">${Object.entries(featuredLabs).map(([n,m])=>`<a class="experiment exp-${n}" href="${lablink(n)}"><div class="experiment-img">${still(m.img)}<span class="lab-tag">${icon(m.ico,21)}${m.type}</span>${n==='mix'?'<div class="wave" aria-hidden="true"></div>':''}</div><div class="exp-caption"><h3>${m.title}</h3><p>${m.line}</p></div></a>`).join('')}</div>`}
function tile(n){const w=works[n];return `<article class="film-tile"><button class="big-still" data-screen="${n}" aria-label="Play ${w.title}">${still(post(n))}<span class="play-disc">${icon('play',18)}</span><span class="duration">${w.time}</span></button><a href="${filmLink(n)}" class="film-cap"><span class="kicker">${w.source}</span><h3>${w.title}</h3><p>${w.genre}</p></a></article>`}
function tiles(ids){return `<div class="film-grid">${ids.map(tile).join('')}</div>`}
function routeHeading(t,sub,over=''){return `<div class="intro">${over?label(over):''}<h1 id="page-title">${t}</h1>${sub?`<p>${sub}</p>`:''}</div>`}
function filters(items,defaultVal){return `<div class="picks" role="group" aria-label="Categories">${items.map(a=>`<button type="button" aria-pressed="${defaultVal===a}">${a}</button>`).join('')}</div>`}
function bindPicks(cb){const p=qs('.picks');p.onclick=e=>{const b=e.target.closest('button');if(!b)return;for(let btn of p.children)btn.setAttribute('aria-pressed',btn===b);cb(b.textContent)}}
function filmNav(active){
 const links=[['films','Films &amp; trailers'],['films/music','Sounds of Preservation'],['watch','Wakka TV']];
 return `<nav class="film-nav" aria-label="Film collections">${links.map(([route,title])=>`<a href="#${route}"${route===active?' aria-current="page"':''}>${title}</a>`).join('')}</nav>`;
}
function filmsPage(slug){
 if(selected.includes(slug))return filmPage(slug);
 if(slug==='music'){
  main.innerHTML=filmNav('films/music')+musicShelf()+invite();
  return;
 }
 const types={'':'All films',shorts:'Short films',trailers:'Trailers',action:'Action'};
 const filter=Object.hasOwn(types,slug)?types[slug]:types[''];
 main.innerHTML=filmNav('films')+`<div class="films-head">${routeHeading('Films &amp; trailers','Stories, fights and trailers made with the games I brought back to my phone.','Machinima by Wakka')}<div class="film-options">${playBtn('reel','Play reel · 0:45')}<a class="text-link" target="_blank" rel="noopener" href="${playlists.films}">Games Off Script on YouTube</a></div></div>
 ${filters(Object.values(types),filter)}<section id="film-shelf" aria-label="Films"></section><p class="fineprint">Independent fan productions. The original games, characters and artwork belong to their respective creators. I direct and revise the films with AI assistance, including custom rendering and editing tools.</p>${invite()}`;
 function shelf(t){
  const films=selected.filter(n=>works[n].type!=='Music'&&(t===types['']||works[n].type===t));
  $id('film-shelf').innerHTML=tiles(films);
 }
 bindPicks(t=>{
  const key=Object.keys(types).find(k=>types[k]===t);
  replaceRoute(key?'films/'+key:'films');
  shelf(t);
 });
 shelf(filter);
}
function filmPage(n){
 const w=works[n];
 const companion=n==='fathoms'?playBtn('newsreel','Play the newsreel',false):n==='newsreel'?playBtn('fathoms','Play the full film',false):'';
 const release=uploads[n]?`<a class="text-link" target="_blank" rel="noopener" href="${videoUrl(uploads[n])}">${uploads[n].short?'Watch the Short on YouTube':'Watch on YouTube'}</a>`:'';
 main.innerHTML=`<nav class="crumb">${n==='waltz'?'<a href="#films/music">Sounds of Preservation</a>':'<a href="#films">All films</a>'}<span>/</span>${w.source}</nav>
 <div class="film-detail"><button class="still-stage ${w.portrait?'vertical':''}" data-screen="${n}" aria-label="Watch ${w.title}">${still(post(n),w.source,true)}<span class="play-disc">${icon('play',27)}</span></button>
 <div class="detail-info">${label(w.genre+' &nbsp; / &nbsp; '+w.time)}<h1 id="page-title">${w.title}</h1><p>${w.desc}</p><div class="actions">${playBtn(n,w.type==='Music'?'Play track':n==='newsreel'?'Play Short':'Play film')}${companion}${Object.hasOwn(modelForFilm,n)?`<a class="btn" href="#cutting-room/models/${modelForFilm[n]}">${icon('orbit',19)}Model Select</a>`:''}${w.lab?labBtn(w.lab,n,n==='return'?'Frame by frame':n==='boundary'||n==='bay'?'Explore the frames':''):''}</div></div></div>
 <div class="note-row"><div><h2>Behind the shot</h2><p>${w.note}</p></div><div><h2>Source</h2><p>${w.game||w.source}</p>${release}${w.gameid||w.gamehref?`<a class="text-link" href="${w.gamehref||'#game-'+w.gameid}">Game page</a>`:''}${n==='sora'?'<a class="text-link" href="#game-kingdom-hearts-v-cast">V CAST game page</a><a class="text-link" href="#cutting-room/frame/sora">Frame by frame</a>':''}${n==='dead'?'<button class="text-link" data-screen="hatch">Watch the camera study</button>':''}</div></div>
 <section class="block">${sectionTitle('More films','#films','All films')}${tiles(selected.filter(k=>k!==n).slice(0,3))}</section>${invite()}`
}
const screenDialog=$id('screening');
let previousPlayerButton;
function screenFilm(n){
 const w=works[n];if(!w)return;
 if(screenPlayer)screenPlayer.pause();
 if(currentCleanup.pause)currentCleanup.pause();
 previousPlayerButton=document.activeElement;
 const detail=n==='reel'?'#films/waltz':selected.includes(n)?filmLink(n):'#cutting-room/studio';
 const player=w.youtubeOnly?
  `<iframe class="release-player${w.portrait?' short-player':''}" title="${esc(w.title)}" src="https://www.youtube-nocookie.com/embed/${uploads[n].id}?autoplay=1&amp;playsinline=1&amp;rel=0" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`:
  `<video class="viewer" controls playsinline preload="auto" poster="assets/wakka-tv/film-${post(n)}.webp" src="assets/wakka-tv/film-${mediaKey(n)}.mp4" aria-label="${esc(w.title)}">${w.caption?`<track label="English" kind="captions" src="assets/wakka-tv/film-${n}.vtt" srclang="en">`:''}</video>`;
 const related=w.youtubeOnly?`<a class="btn" target="_blank" rel="noopener" href="${videoUrl(uploads[n])}">Open on YouTube</a>`:
  w.lab?labBtn(w.lab,n,'The Cutting Room'):`<a href="#films" class="text-link">Browse films</a>`;
 screenDialog.innerHTML=`<div class="screen-top"><div><span class="kicker">${w.source}</span><h2 id="film-heading">${w.title}</h2></div><button class="square" aria-label="Close film" data-exit>${icon('close')}</button></div>${player}<div class="screen-foot"><a href="${detail}" class="text-link">${n==='reel'?'Music · Three-Barrel Waltz':selected.includes(n)?'About this film':'Omni Studio'}</a>${related}</div>`;
 screenDialog.showModal();qs('video',screenDialog)?.play().catch(()=>{});
}
function closeFilm(){if(screenDialog.open)screenDialog.close()}
screenDialog.addEventListener('click',e=>{if(e.target.closest('[data-exit],a')||e.target===screenDialog)closeFilm()});
screenDialog.addEventListener('close',()=>{if(screenDialog.open)return;const v=qs('video',screenDialog);if(v){v.pause();v.removeAttribute('src');v.load()}screenDialog.replaceChildren();if(previousPlayerButton?.isConnected)previousPlayerButton.focus({preventScroll:true})});
document.addEventListener('click',e=>{const btn=e.target.closest('[data-screen]');if(btn)screenFilm(btn.dataset.screen)})


;
'use strict';
const trackTitle=['Vandal','Breath & pulse','RIG','Station & steps','Impacts','Score'];
const fpsById={return:60,sora:60,boundary:30,bay:24,dead:24};
function stamp(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
function labHeading(m){return `<nav class="crumb"><a href="#cutting-room">The Cutting Room</a><span>/</span>${m.type}</nav><div class="lab-heading"><h1 id="page-title">${m.title}</h1>${playBtn(m.id,'Watch film',false)}</div>`}
function studioIntro(){return `<div class="studio-slice"><button type="button" class="big-still" data-screen="studio" aria-label="Watch the Omni Studio reel">${still('studio')}<span class="play-disc">${icon('play',20)}</span></button><div>${label('Behind the scenes')}<h2>Omni Studio</h2><p>I needed a way to move the camera around a scene. That grew into an Android editor with six prepared sets, from the Crossover Tube to Junon.</p><a href="#cutting-room/studio" class="btn">${icon('camera',19)}Inside the editor</a></div></div>`}
function cuttingRoom(kind,film){
 if(kind==='models'||kind==='discoveries')return modelLab(kind,film);
 if(kind==='camera')return orbitLab();if(kind==='mix')return mixer();if(kind==='frame')return frames(film);if(kind==='studio')return studioPage();
 main.innerHTML=routeHeading('The Cutting Room','Get behind the camera, walk through hidden test rooms, mix a scene or take a fight apart one frame at a time.','Interactive experiments')+labCards()+studioIntro()+invite()
}
function studioPage(){
 main.innerHTML=`<nav class="crumb"><a href="#cutting-room">The Cutting Room</a><span>/</span>Behind the scenes</nav>${routeHeading('Omni Studio','A private Android editor built around the films. The camera, staging and sound tools started with individual shots.','On the phone')}
 <div class="film-grid">${['studio','junon','hatch'].map(n=>`<article class="film-tile"><button class="big-still" data-screen="${n}" aria-label="Play ${works[n].title}">${still(n)}<span class="play-disc">${icon('play',18)}</span><span class="duration">${works[n].time}</span></button><div class="film-cap"><h3>${works[n].title}</h3><p>${works[n].desc}</p></div></article>`).join('')}</div>
 <section class="note-row"><div><h2>Six sets</h2><p>The Crossover Tube from Dead Space, the FFVII snowboarding course and four locations from Lost Episode. I can place the actors, set camera moves, light the scene and compare takes.</p></div><div><h2>One shot, two angles</h2><p>Compare the view behind Vandal in the film with the camera in Through the Hatch.</p><div class="actions">${playBtn('dead','The film')}${playBtn('hatch','Camera study',false)}</div></div></section>${invite()}`
}
function savePic(src,filename){
 const lightbox=el('dialog',null,'capture');
 lightbox.setAttribute('aria-label','Clean frame');
 lightbox.innerHTML=`<div class="screen-top"><h2>Your shot</h2><button class="square" aria-label="Close shot">${icon('close')}</button></div><img alt="Your frame without controls"><div class="screen-foot"><span>On a phone, you can also press and hold the image.</span><a class="btn lime">Download PNG</a></div>`;
 qs('img',lightbox).src=src;
 const link=qs('a',lightbox);link.href=src;link.download=filename+'.png';
 lightbox.onclick=e=>{if(e.target===lightbox||e.target.closest('button'))lightbox.close()};
 lightbox.onclose=()=>lightbox.remove();document.body.append(lightbox);lightbox.showModal()
}
function feedback(b,t){let label=b.innerHTML;b.disabled=true;b.textContent=t;setTimeout(()=>{b.innerHTML=label;b.disabled=false},1650)}
function orbitLab(){
 const m=modules.camera;
 main.innerHTML=labHeading(m)+`<div class="lab camera-space"><section class="orbit-view"><div id="cam-host"><iframe id="orbit" src="assets/wakka-tv/camera.html" title="Sora vs. Sora interactive camera" allow="fullscreen"></iframe><button id="leave-full" class="square" aria-label="Exit expanded view">${icon('close')}</button></div><div class="toolrow"><button class="btn" id="full-cam">${icon('expand',18)}Expand</button><button class="btn lime" id="snap">${icon('photo',18)}Save shot</button></div></section>
 <div class="behind">${label('Camera test')}<h2>One sprite. One model.</h2><p>Drag around both Soras. Stop behind the V CAST model and watch how the coded sprite turns to meet your camera.</p>
 <p id="camera-how">Drag up or down to tilt. Pinch or scroll to zoom. Tap the scene to hide the controls.</p><a href="#cutting-room/models" class="text-link">Open Model Select</a><a href="#films/sora" class="text-link">About One Lock, Two Keys</a><a href="#cutting-room/frame/sora" class="text-link">Step through the replay</a></div></div>`;
 const host=$id('cam-host'),frame=$id('orbit'),snap=$id('snap');
 frame.onload=()=>{setTimeout(()=>{if(frame.contentDocument?.querySelector('#sub')?.textContent.includes('360'))$id('camera-how').textContent='This browser is using the 72-angle preview. Drag to orbit or use the slider. Tap to hide the controls.'},700)}
 snap.onclick=()=>{try{savePic(frame.contentWindow.saveShot(),'Sora-vs-Sora-'+frame.contentDocument.querySelector('#angle').textContent.slice(0,-1))}catch{feedback(snap,'Try again')}};
 const expand=flag=>{host.classList.toggle('enlarged',flag);document.body.classList.toggle('wide-open',flag)};
 $id('full-cam').onclick=()=>expand(true);$id('leave-full').onclick=()=>expand(false);
 const exit=e=>{if(e.key==='Escape')expand(false)};document.addEventListener('keydown',exit);frame.addEventListener('load',()=>frame.contentDocument?.addEventListener('keydown',exit));
 currentCleanup.dispose=()=>{expand(false);document.removeEventListener('keydown',exit)}
}
function mixer(){
 main.innerHTML=labHeading(modules.mix)+`<div class="mix-space lab">
 <section class="mix-console">
 <div class="mix-video"><video src="assets/wakka-tv/film-door.mp4" preload="auto" playsinline muted poster="assets/wakka-tv/film-mix.webp" aria-label="The Other Side, hatch scene"></video><span>00:15 – 00:33</span></div>
 <div class="transport"><button id="mix-play" class="square lime" aria-label="Play mix">${icon('play')}</button><input id="mix-pos" aria-label="Scene time" type="range" min="0" max="17.98" step=".01" value="0"><output id="mix-clock">0:00 / 0:18</output></div>
 <div class="mix-status" role="status">Play the scene, then tap a speaker to mute a track.</div>
 </section>
 <section class="mix-controls"><div class="toolrow"><h2>Sound mixer</h2><button class="text-link" id="reset-mix">${icon('reset',17)}Reset</button></div>
 ${trackTitle.map((s,i)=>`<div class="track"><button class="track-mute" aria-label="Mute ${s}" aria-pressed="false" data-mute="${i}">${icon('volume',18)}</button><label for="gain${i}">${s}</label><input id="gain${i}" type="range" value="100" step="1" min="0" max="125" aria-label="${s} level"><output for="gain${i}">100%</output><button class="solo" aria-label="Solo ${s}" aria-pressed="false" data-solo="${i}">Solo</button></div>`).join('')}</section></div>
 <section class="note-row"><div><h2>Listen for the knocks</h2><p>Two close together, then one on its own. Try pulling out the score and listen to the station around Vandal. This is an 18-second section of the film’s six original audio tracks.</p></div><div><h2>From the same set</h2><div class="actions">${playBtn('hatch','Camera study',false)}<a href="#films/dead" class="text-link">About the film</a></div></div></section>`
 const v=qs('.mix-video video'),b=$id('mix-play'),scr=$id('mix-pos'),note=qs('.mix-status'),clock=$id('mix-clock'),tracks=[...main.querySelectorAll('.track')];
 let context,buffers,preparing=false,disposed=false,playing=false,gains=[],nodes=[],raf=0,since=0,solo=-1,active=tracks.map(()=>true);
 function update(){
  tracks.forEach((row,i)=>{
    const range=qs('input',row),mute=qs('.track-mute',row);
    const on=active[i]&&(solo===-1||i===solo);
    row.classList.toggle('silent',!on);row.classList.toggle('isolated',solo===i);
    mute.setAttribute('aria-pressed',String(!active[i]));mute.innerHTML=icon(active[i]?'volume':'mute',18);
    qs('.solo',row).setAttribute('aria-pressed',String(solo===i));qs('output',row).textContent=range.value+'%';
    if(gains[i])gains[i].gain.setTargetAtTime(on?Number(range.value)/100:0,context.currentTime,.008)
  })
 }
 tracks.forEach((row,i)=>{qs('input',row).oninput=update;qs('.track-mute',row).onclick=()=>{active[i]=!active[i];update()};qs('.solo',row).onclick=()=>{solo=solo===i?-1:i;if(solo===i)active[i]=true;update()}});
 $id('reset-mix').onclick=()=>{active.fill(true);solo=-1;tracks.forEach(row=>qs('input',row).value=100);update()};
 function stopSounds(){nodes.forEach(node=>{try{node.stop();node.disconnect()}catch{}});nodes=[];cancelAnimationFrame(raf)}
 function startSounds(at){
  stopSounds();if(!buffers||disposed)return;
  let start=context.currentTime+.015;since=start-at;
  nodes=buffers.map((buffer,i)=>{const s=context.createBufferSource();s.buffer=buffer;s.connect(gains[i]);s.start(start,at);return s});tick()
 }
 function time(){scr.value=v.currentTime;clock.textContent=stamp(v.currentTime)+' / 0:18'}
 function tick(){if(!playing||disposed)return;time();if(Math.abs(context.currentTime-since-v.currentTime)>.14&&v.readyState>=2&&!v.seeking){startSounds(v.currentTime);return}raf=requestAnimationFrame(tick)}
 function styleBtn(){b.innerHTML=icon(playing?'pause':'play');b.setAttribute('aria-label',playing?'Pause mix':'Play mix')}
 function stop(){playing=false;stopSounds();v.pause();styleBtn()}
 v.onended=()=>{stop();v.currentTime=0;time()};v.onpause=()=>{if(!v.ended&&playing)stop()};v.onwaiting=()=>{if(playing)stopSounds()};
 v.onplaying=()=>{if(playing&&buffers)startSounds(v.currentTime)};
 b.onclick=async()=>{
  if(preparing)return;if(playing){stop();return}
  preparing=true;b.disabled=true;
  try{
   if(!context){context=new(window.AudioContext||window.webkitAudioContext)();let mix=context.createGain();mix.gain.value=.82;mix.connect(context.destination);gains=tracks.map(()=>{let g=context.createGain();g.connect(mix);return g});update()}
   await context.resume();
   if(!buffers){note.textContent='Loading the six tracks…';buffers=await Promise.all(tracks.map(async(_,i)=>{const r=await fetch('assets/wakka-tv/film-track'+i+'.mp3');if(!r.ok)throw Error();return context.decodeAudioData(await r.arrayBuffer())}))}
   if(disposed)return;
   if(v.currentTime>17.94)v.currentTime=0;playing=true;await v.play();
   if(disposed||!playing)return;styleBtn();if(!nodes.length)startSounds(v.currentTime);
   note.textContent='Use Solo to hear one track. Tap it again to bring the others back.';
  }catch(e){stop();note.textContent='The mix could not start. Tap play to retry.'}finally{preparing=false;b.disabled=false}
 };
 scr.oninput=()=>{stop();v.currentTime=+scr.value;time()};
 const background=()=>{if(document.hidden)stop()};document.addEventListener('visibilitychange',background)
 currentCleanup.pause=stop;currentCleanup.dispose=()=>{disposed=true;stop();document.removeEventListener('visibilitychange',background);if(context)context.close()}
}
function frames(request){
 const id=Object.hasOwn(fpsById,request)?request:'return',w=works[id],fps=fpsById[id];
 const captions={return:['Crate catch',5.56,'Kinesis',16.45,'Return',21.25],sora:['First clash',9.2,'Keyhole',19.6,'Ice ramp',32.7,'Replay',39.1],dead:['The hatch',19.58,'Target',30.05,'Reversal',59.08],boundary:['The HUD',4.7,'Turn',21.3,'Play',69.33],bay:['Cargo',15.38,'Rotation',70.75,'Clearance',77.2]}[id];
 main.innerHTML=labHeading({...modules.frame,id,title:w.title})+`<div class="frame-lab lab"><section>
 <div class="frame-stage"><video playsinline muted preload="auto" poster="assets/wakka-tv/film-${post(id)}.webp" src="assets/wakka-tv/film-${mediaKey(id)}.mp4" aria-label="Frame viewer for ${w.title}"></video><span class="meter">${fps} FPS</span></div>
 <div class="film-strip"><img src="assets/wakka-tv/film-${mediaKey(id)}-strip.webp" alt=""><input id="track-time" type="range" aria-label="Frame number" value="0" min="0" max="1"></div>
 <div class="transport transport-frame"><button class="square" aria-label="Previous frame" id="before">${icon('prev')}</button><button id="run" class="square lime" aria-label="Play">${icon('play')}</button><button class="square" aria-label="Next frame" id="after">${icon('next')}</button><output id="current-frame">Frame 0</output><select aria-label="Speed" id="rate"><option value=".25">0.25×</option><option value=".5">0.5×</option><option value="1">1×</option></select></div></section>
 <div class="behind"><label for="pick-film" class="kicker">Choose footage</label><select id="pick-film">${Object.keys(fpsById).map(n=>`<option value="${n}" ${n===id?'selected':''}>${works[n].title}</option>`).join('')}</select>
 <h2>Jump to a shot</h2><div class="cues">${captions.flatMap((v,i)=>i%2===0?[i]:[]).map(i=>`<button data-t="${captions[i+1]}"><span>${captions[i]}</span><span>${stamp(captions[i+1])}</span></button>`).join('')}</div>
 <button class="btn" id="grab">${icon('photo',18)}Save frame</button>
 <p class="frame-note">The viewer is silent. Use Watch film for the full mix.</p></div></div>`;
 const v=qs('.frame-stage video'),run=$id('run'),scr=$id('track-time'),meter=$id('current-frame');
 let index=0,limit=0,raf=0,ready=false;
 function display(i){index=Math.max(0,Math.min(limit,i));meter.textContent='Frame '+String(index+1).padStart(4,'0');scr.value=index}
 function seek(i){v.pause();display(i);if(ready)v.currentTime=(index+.25)/fps}
 function advance(){if(v.paused)return;display(Math.floor(v.currentTime*fps));raf=requestAnimationFrame(advance)}
 function refresh(){run.innerHTML=icon(v.paused?'play':'pause');run.setAttribute('aria-label',v.paused?'Play':'Pause');cancelAnimationFrame(raf);if(!v.paused)advance()}
 v.onloadedmetadata=()=>{limit=Math.round(v.duration*fps)-1;scr.max=limit;ready=true;v.playbackRate=.25;seek(Math.round(captions[3]*fps))};
 v.onpause=refresh;v.onplay=refresh;run.onclick=()=>{if(v.paused)v.play().catch(()=>{});else{v.pause();seek(Math.floor(v.currentTime*fps))}};
 scr.oninput=()=>seek(+scr.value);$id('before').onclick=()=>seek(index-1);$id('after').onclick=()=>seek(index+1);
 $id('rate').onchange=e=>v.playbackRate=+e.target.value;$id('pick-film').onchange=e=>location.hash=lablink('frame',e.target.value);
 main.querySelectorAll('[data-t]').forEach(btn=>btn.onclick=()=>seek(Math.round(+btn.dataset.t*fps)));
 const grab=$id('grab');grab.onclick=()=>{v.pause();if(!v.videoWidth||v.seeking)return feedback(grab,'Try again');const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);savePic(c.toDataURL(),'Wakka-'+id+'-'+(index+1))};
 currentCleanup.pause=()=>v.pause();currentCleanup.dispose=()=>{cancelAnimationFrame(raf);v.pause()}
}


;
'use strict';
let currentCleanup={},broadcast=0;
const lineup=[['reel','spark'],['boundary','touch'],['dead','blast'],['bay','bay'],['fathoms','fathoms'],['return','two']];
function home(){
 main.innerHTML=`<div class="workshop-intro">
  <h1 id="page-title">Wakka’s <em>Workshop</em></h1>
  <p>I get weird old phone games running on modern Android. Somewhere along the way, I started making movies with them.</p>
 </div>
 <div class="workshop">
  <section class="player-row omni-row" aria-labelledby="omni-title">
   <div class="player-screen" aria-hidden="true"><img src="assets/wakka-tv/omni-library.jpg" alt="" width="654" height="1536" fetchpriority="high"></div>
   <div class="player-copy">
    <h2 id="omni-title">Omni Player</h2>
    <p>Flip phones, iOS and more.</p>
    <div class="actions">
     <a class="btn lime" href="${omni}" aria-label="Download Omni Player on GitHub">Download</a>
     <a class="library-link" href="#games?public=1" aria-label="See games for Omni Player">See games</a>
    </div>
   </div>
  </section>
  <section class="player-row apple-row" aria-labelledby="apple-title">
   <div class="player-screen" aria-hidden="true"><img src="assets/wakka-tv/apple-library.webp" alt="" width="783" height="1536" fetchpriority="high"></div>
   <div class="player-copy">
    <h2 id="apple-title">Apple Bridge</h2>
    <p>iPhone and iPad games.</p>
    <div class="actions">
     <a class="btn lime" href="${apple}" aria-label="Download Apple Bridge on GitHub">Download</a>
     <a class="library-link" href="#games?platform=iPhone&amp;public=1" aria-label="See games for Apple Bridge">See games</a>
    </div>
   </div>
  </section>
  <section class="air" aria-label="Featured films">
   <div class="tuning" id="broadcast"></div>
   <div class="tube-top"><h2>Films</h2><a href="#films">All films</a></div>
   <div class="tube-bottom"><div class="program" id="program" aria-live="polite"></div>
   <div class="channel-controls"><button class="square" id="last-show" aria-label="Previous film">${icon('prev',19)}</button><button class="square" id="next-show" aria-label="Next film">${icon('next',19)}</button></div></div>
   <div class="ticks" aria-hidden="true"></div>
  </section>
 </div>
 <section class="lab-home block">${sectionTitle('<a href="#cutting-room">The Cutting Room</a>','#cutting-room','All experiments','clap')}${labCards()}</section>
 <section class="preserve block">
  <div><h2>Play the originals</h2><p>Bring your own game files. Pick a game to see which edition you need and how to load it on Android.</p>
   <div class="actions"><a class="btn lime" href="#games">${icon('pad')}Find a game</a></div>
  </div>
  <div class="index-list">
   <a href="${site}playthroughs/"><strong>Wakka’s Playthroughs</strong><span>My checkpoints on Android</span></a>
   <a href="#archives"><strong>Game archives</strong><span>Browse by platform and publisher</span></a>
   <a href="${histories}"><strong>Bridges Before You Played Them</strong><span>How I got the games running</span></a>
   <a href="#projects"><strong>Projects &amp; tools</strong><span>Standalone bridges, Omni Studio and RIPPLE</span></a>
  </div>
 </section>${invite()}`;
 function tune(to){
  broadcast=(to+lineup.length)%lineup.length;
  const [id,img]=lineup[broadcast],w=works[id],reel=id==='reel';
  $id('broadcast').innerHTML=`<button class="broadcast-play" data-screen="${id}" aria-label="Play ${w.title}">${still(img,'',true)}${id!=='boundary'?`<span class="play-disc">${icon('play',30)}</span>`:''}</button>`;
  const caption=`<strong>${reel?'Play my reel':id==='fathoms'?'40K Fathoms':w.title}</strong><span>${reel?'Machinima':w.source} <b>/</b> ${w.time}</span>`;
  $id('program').innerHTML=reel?caption:`<a href="#films/${id}">${caption}</a>`;
  qs('.ticks').innerHTML=lineup.map((s,i)=>`<i class="${i===broadcast?'tuned':''}"></i>`).join('')
 }
 $id('last-show').onclick=()=>tune(broadcast-1);$id('next-show').onclick=()=>tune(broadcast+1);tune(broadcast);
 const plate=$id('broadcast');let point=null;
 plate.ontouchstart=e=>{point=e.touches[0]};
 plate.ontouchend=e=>{if(!point)return;const t=e.changedTouches[0],dx=t.clientX-point.clientX;if(Math.abs(dx)>50&&Math.abs(dx)>1.25*Math.abs(t.clientY-point.clientY)){e.preventDefault();tune(broadcast-Math.sign(dx))}point=null};
}
function projects(){
 main.innerHTML=routeHeading('Projects','Players, filmmaking tools and a collection of experiments that got out of hand.')+`<section class="section"><div class="section-head"><h2 id="get-playing">Get playing</h2></div><div class="mini-grid">
 <article class="mini"><h3>Omni Player</h3><p>Bring your original game files. Play games from flip phones, N-Gage, iPhone and more on Android.</p>${link(omni,'Get Omni Player','lime')} ${link('#games','Find a game','link')}</article>
 <article class="mini"><h3>Apple Bridge</h3><p>A dedicated Android player for supported iPhone and iPad games.</p>${link(apple,'Get Apple Bridge')}</article></div></section>`+projectsMarkup()+invite()
}
function gameFilms(id,slug){
 const matches=selected.filter(k=>!!works[k].gameid&&((id&&works[k].gameid===id)||(slug&&catalogPages[works[k].gameid]===slug)||(id==='kingdom-hearts-v-cast'&&k==='sora')));
 if(slug==='dds')matches.push('ats');if(!matches.length)return;
 const block=el('section',null,'game-connections section');
 block.innerHTML=`<h2>Made with this game</h2>
 ${id==='dead-space'?`<p class="line-links"><a href="https://www.youtube.com/watch?v=TIBCo3q_u38">Two Knocks · Recovery</a><a href="https://www.youtube.com/shorts/ayzjfuswj-0">One Bar of Oxygen · Music</a></p>`:''}
 ${matches.map(n=>`<div class="connection"><a href="${filmLink(n)}">${still(post(n))}<span>${works[n].title}</span></a><div class="actions">${playBtn(n,'Watch')}${works[n].lab?labBtn(works[n].lab,n,n==='boundary'||n==='bay'?'Explore frames':''):''}</div></div>`).join('')}`;
 main.insertBefore(block,qs('.roster-info',main)||null)
}
const tvSeries={
 "spotlight": {
  "title": "Game Spotlight",
  "ids": [
   "dUVZbRlnZ3M",
   "wC7i3y6Nsaw",
   "LfZtb5I6cWU",
   "6NEI9RiC9nU",
   "z6k1DYKm4EY",
   "YUXIU2nGb9s",
   "BEQvQ-I0n0c",
   "pPWsaUcGXpw"
  ]
 },
 "dualsense": {
  "title": "DualSense of Humor",
  "ids": [
   "v51iBwzt3iU",
   "BUBusVnRilo",
   "AhM_3ySV3HI",
   "5hk2dp7ICic"
  ]
 }
};
const tvFilters={'':'All videos',recovery:'Recovery updates',gameplay:'Gameplay',updates:'Player updates',
 experiments:'Experiments',behind:'Behind the scenes',machinima:'Machinima',trailers:'Trailers',tracks:'Sounds of Preservation'};
function videoLibrary(){
 const films=Object.entries(works).filter(([k])=>k!=='waltz').map(([key,w])=>({
   key,title:w.title,series:w.source,type:w.type==='Trailers'?'Trailers':w.type==='Behind the scenes'?'Behind the scenes':'Machinima',
   original:[w.game,w.genre,key==='fathoms'?'Space Hulk':key==='newsreel'?'40K Fathoms Imperial Newsreel':''].join(' '),
   hosted:!!w.youtubeOnly,art:post(key)
 }));
 const archive=window.extraGuide.filter(r=>!videos.some(o=>o.id===r.id));
 return [...archive,...videos,...films.filter(r=>r.type==='Behind the scenes'),...films.filter(r=>r.type!=='Behind the scenes'),...soundTracks];
}
function videoIndex(r){
 const titles=[r.title,r.series,r.original,r.genre,r.gameTitle,games[r.game]?.title,r.type,
  ...Object.values(tvSeries).filter(s=>s.ids.includes(r.id)).map(s=>s.title)];
 const words=fold(titles.join(' '));
 if(words.includes('kingdom hearts')||r.key==='sora')titles.push('KH','Kingdom Hearts','Sora');
 if(r.key==='sora')titles.push('Sora vs Sora','KH coded','V CAST');
 if(words.includes('final fantasy vii')||r.game==='dirge'||r.key==='boundary')titles.push('FFVII','FF7','Final Fantasy VII');
 if(words.includes('resident evil 4'))titles.push('RE4');
 if(words.includes('metal gear solid'))titles.push('MGS');
 if(words.includes('digital devil saga')||r.key==='ats')titles.push('DDS','A Test Server','A’s Test Server');
 if(words.includes('rush marine')||r.game==='rush')titles.push('Mega Man','Rockman','Rush Marine');
 if(words.includes('devil may cry'))titles.push('DMC');
 return searchIndex(...titles);
}
function watch(item,params=new URLSearchParams()){
 const records=videoLibrary();
 const series=Object.hasOwn(tvSeries,item)?tvSeries[item]:null;
 const items=series?series.ids.map(id=>records.find(r=>r.id===id)).filter(Boolean):records;
 const lookup=items.map(r=>({record:r,index:videoIndex(r)}));
 let category=Object.hasOwn(tvFilters,item)?item:'';
 const intro=series?
  `<nav class="crumb"><a href="#watch">All of Wakka TV</a></nav><div class="series-head"><h1 id="page-title">${series.title}</h1></div>`:
  `<div class="watch-intro"><div>${routeHeading('Wakka TV','Turn the dial for a game I’ve brought back, or search every video I’ve put on the site.')}
   <div class="actions">${Object.entries(tvSeries).map(([key,s])=>link('#watch/'+key,s.title)).join('')}</div>
   <a class="text-link" href="${channel}" target="_blank" rel="noopener">${icon('play',15)}My YouTube channel</a></div>${tvMarkup()}</div>`;
 main.innerHTML=filmNav('watch')+intro+`<section class="tv-library">
  <div class="title-row"><h2>${series?'Episodes':'Video library'}</h2><label class="finder">${icon('search')}<input type="search" placeholder="Search videos and games" id="watch-query" aria-label="Search videos and games"></label></div>
  ${series?'':`<select id="tv-category" aria-label="Video category">${Object.entries(tvFilters).map(([key,t])=>`<option value="${key}">${t}</option>`).join('')}</select>${filters(Object.values(tvFilters),tvFilters[category])}`}
  <div class="results-summary"><p id="hits" class="kicker" role="status"></p><button class="text-link" type="button" id="tv-clear" hidden>Clear filters</button></div>
  <div id="guide" class="program-list"></div></section>`;
 if(!series)setupTV();
 const input=$id('watch-query'),clear=$id('tv-clear');
 input.value=params.get('q')||'';
 function draw(){
  const q=input.value.trim(),slug=series?item:category;
  replaceRoute(slug?'watch/'+slug:'watch',{q});
  clear.hidden=!(category||q);
  const rows=lookup.filter(({record:r,index})=>(!category||r.type===tvFilters[category])&&matchesSearch(index,q));
  $id('hits').textContent=rows.length?rows.length+' video'+(rows.length===1?'':'s'):'No videos found.';
  $id('guide').innerHTML=rows.map(({record:r},i)=>{
   const local=!!r.key||tuneById.has(r.id);
   const imageSrc=r.art?'assets/wakka-tv/film-'+r.art+'.webp':images[r.image]||'assets/wakka-tv/'+r.id+'.jpg';
   const title=esc(r.title),thumb=`<img alt="" src="${imageSrc}" loading="lazy" decoding="async">`;
   const action=r.key?'data-screen="'+r.key+'"':local?'data-film="'+r.id+'"':'href="'+videoUrl(r)+'" target="_blank" rel="noopener"';
   const tag=local?'button':'a';
   return `<${tag} ${action} class="listing"><span class="list-still tone${i%4}">${thumb}${icon('play',18)}</span><span class="list-title"><span>${esc(r.type)}${local&&!r.hosted?'':' · YouTube'}</span>${title}<small>${esc(r.series||games[r.game]?.title||'')}</small></span></${tag}>`
  }).join('')||'<p class="empty-result">Try another title or clear the filters.</p>';
 }
 input.oninput=draw;
 if(!series){
  const dropdown=$id('tv-category');
  dropdown.value=category;
  const buttons=qs('.picks').children;
  dropdown.onchange=()=>buttons[dropdown.selectedIndex].click();
  bindPicks(t=>{
   category=Object.keys(tvFilters).find(k=>tvFilters[k]===t);
   dropdown.value=category;
   draw();
  });
 }
 clear.onclick=()=>{
  input.value='';
  if(category)qs('.picks button').click();
  else draw();
  input.focus();
 };
 draw();
}
function work(){
 main.innerHTML=`<section class="work-layout">
 <div class="work-copy">
 ${label('Available for paid work')}<h1 id="page-title">Work with me</h1>
 <p>I make films with video games and build tools to get shots I can’t get by playing.</p>
 <p>I’m open to paid projects, studio roles and collaborations in machinima, cinematic capture, trailer editing and sound design.</p>
 <div class="actions"><a class="btn lime" href="https://www.reddit.com/user/Wakkatobakka/" target="_blank" rel="noopener">${icon('chat',20)}Contact me on Reddit</a></div>
 <p class="contact-note">Tap <strong>Chat</strong> on my profile, <strong>u/Wakkatobakka</strong>. Tell me what you’re making, the shot you have in mind and your timeline.</p>
 </div>
 <div class="work-reel">
 <button class="big-still" type="button" data-screen="reel" aria-label="Play Wakka’s film reel, 45 seconds">
 ${still(post('reel'),'',true)}<span class="play-disc">${icon('play',28)}</span><span class="duration">${works.reel.time}</span>
 </button>
 <div class="work-caption"><button class="text-link" type="button" data-screen="reel">${icon('play',15)}Play film reel</button><a class="text-link" href="#cutting-room">The Cutting Room</a></div>
 </div></section>
 <section class="block">${sectionTitle('Selected work','#films','All films')}${tiles(['bay','dead','return'])}</section>`
}
function drawWave(){
 const target=qs('.wave');if(!target)return;
 target.innerHTML=Array.from({length:65},(_,i)=>`<i style="height:${8+Math.floor(76*Math.abs(Math.sin(i*.56)*Math.sin(i*.24))*Math.sin(i/65*Math.PI))}%"></i>`).join('')
}
const navBtn=qs('.menu-toggle'),navMenu=$id('navigation');
function mobileMenu(o){navBtn.setAttribute('aria-expanded',o);navBtn.setAttribute('aria-label',o?'Close menu':'Open menu');navMenu.classList.toggle('show-nav',o)}
navBtn.onclick=()=>mobileMenu(navBtn.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!e.target.closest('.menu-toggle'))mobileMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navMenu.classList.contains('show-nav')){mobileMenu(false);navBtn.focus()}});
const pages={home,films:filmsPage,'cutting-room':cuttingRoom,watch,games:fullGameFinder,projects,archives:renderArchives,work};
const routeAliases=new Map([
 ['catalogues','archives'],['gameplay','watch/gameplay'],['watch/sounds','films/music'],
 ['omni','get-playing'],['play','get-playing'],['apple-bridge','get-playing'],['about','site-about']
]);
let renderId=0;
async function go(focus=false){
 const task=++renderId;
 const [raw,query]=location.hash.slice(1).split('?'),params=new URLSearchParams(query);
 const route=routeAliases.get(raw)||raw;
 let [path,item,sub]=route.split('/');
 if(path==='game'&&Object.hasOwn(idBySlug,item))path='game-'+idBySlug[item];
 const canonical=path.startsWith('game-')?path:route;
 if(canonical!==raw)replaceRoute(canonical,Object.fromEntries(params));
 const section=['get-playing','ripple','tools','bridges','site-about','histories'].includes(path)?path:'';
 const rowId=path.startsWith('game-')?path.slice(5):'';
 const gameItem=path==='game'&&Object.hasOwn(games,item);
 const page=section==='histories'?'archives':section?'projects':rowId||gameItem?'games':Object.hasOwn(pages,path)?path:'home';
 qs('dialog.capture')?.close();if(currentCleanup.dispose)currentCleanup.dispose();currentCleanup={};closeFilm();if(theater.open)theater.close();disposePlayer();mobileMenu(false);
 main.querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src');v.load()});
 document.body.dataset.page=page;
 const primary=page==='watch'?'films':page;
 for(const a of document.querySelectorAll('[data-nav]')){if(a.dataset.nav===primary)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 if(page==='games'&&!gameItem&&!publicRoster){
  main.innerHTML='<p class="page-head" role="status">Loading games…</p>';
  try{await getRoster()}catch{}
  if(task!==renderId)return;
 }
 if(gameItem){renderGame(item);gameFilms(null,item)}
 else if(page==='games'&&!publicRoster){
  main.innerHTML=`<section class="page-head"><h1 id="page-title">Game catalog unavailable</h1><p>Try again or use a guide for file lists and setup steps.</p><div class="actions"><button class="btn lime" id="retry-games">Try again</button>${link(guide,'Omni game guide')}${link(appleGuide,'Apple Bridge guide')}</div></section>`;
  $id('retry-games').onclick=()=>go(true);
 }
 else if(rowId){
  const row=publicRoster.find(g=>g.id===rowId);
  if(row){publicGamePage(row);gameFilms(row.id,catalogPages[row.id])}
  else main.innerHTML=`<section class="page-head"><h1 id="page-title">Game unavailable</h1>${link('#games','Find a game','lime')}</section>`;
 }
 else if(page==='games')fullGameFinder(params);
 else if(page==='watch')watch(item,params);
 else pages[page](item,sub);
 drawWave();
 const heading=$id('page-title');document.title=page==='home'?'Wakka’s Workshop · Wakkatobakka':(heading?.textContent||'Wakka TV')+' · Wakkatobakka';
 const target=section?$id(section):page==='watch'&&!Object.hasOwn(tvSeries,item)&&(item||params.get('q'))?qs('.tv-library'):null;
 if(target){
  if(focus){target.tabIndex=-1;target.focus({preventScroll:true})}
  target.scrollIntoView();
  return;
 }
 if(focus&&heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
 scrollTo(0,0)
}
window.addEventListener('hashchange',()=>go(true));qs('.skip').onclick=e=>{e.preventDefault();main.focus()};
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.getAttribute('href')?.startsWith('#')&&a.hash===location.hash&&!e.defaultPrevented){e.preventDefault();window.scrollTo(0,0)}})
go();

