import {languageControl, localizeDocument} from '../../../packages/gameplay/localize-dom.js';
import {saveLanguage} from '../../../packages/gameplay/locale.js';
import {mountGameShareButton} from './game-sharing.js';
import '../../../packages/gameplay/language.css';
import {mountAccountNav,renderShared} from './account.js';
import {mountTrackingLoader} from './tracking-loader.js';
import {brandLink, SITE_URL} from './brand.js';
import './style.css';
import './landing.css';
import {games} from './games.js';
import {renderGameStats} from './admin-stats.js';
import {mountPlayStats} from './gameplay/play-stats.js';
import {installGameGuides} from './game-guide-dialog.js';
import {mountGame} from './gameplay/shell.js';
import {drawPreview, setupPlayground, startConcept} from './playground.js';
import {renderLibrary, renderGallery, renderClip} from './clips.js';
import {installGoogleAnalytics} from './analytics.js';
installGoogleAnalytics();
const app=document.querySelector('#app');
const arrow='<span aria-hidden="true">↗</span>';
const nav=()=>`<a class="skip" href="#main">Skip to content</a><header class="nav"><a class="brand" href="/" aria-label="Hopmodo home">${brandLink()}</a><nav aria-label="Main navigation"><a href="/gallery" data-i18n="landing.gallery">The gallery</a></nav><span data-account-nav></span><a class="nav-play" href="/#arcade">Let’s play ${arrow}</a></header>`;
const footer=()=>`<footer class="footer"><a class="brand" href="/" aria-label="Hopmodo home">${brandLink()}</a><p>Get moving. Have fun.</p><div><a href="/library" data-i18n="landing.myClips">My clips</a><a href="/shared" data-i18n="landing.mySharedClips">My shared clips</a><a href="/gallery">Gallery</a><a href="/#built">About Hopmodo</a></div></footer>`;
const gameCard=g=>`<article class="game-card ${g.color}" data-control-category="${g.controlProfile.category}"><a class="game-art" href="/play/${g.id}" aria-label="${g.kind==='concept'?'Try the concept':'Play'} ${g.title}">${g.cover?`<img src="${g.cover.src}" alt="${g.cover.alt}" width="1536" height="1024" loading="lazy" decoding="async">`:g.poster?`<span class="game-poster" aria-hidden="true">${g.poster}</span>`:`<canvas data-preview="${g.preview||g.id}" width="720" height="480" role="img" aria-label="${g.title} illustrated game preview"></canvas>`}<span class="game-status">${g.kind==='playable'?'Ready to play':'Concept preview'}</span><span class="launch" aria-hidden="true">↗</span></a><div class="game-info"><p class="game-meta">${g.label}</p><p class="control-category">${g.controlProfile.label}</p><h3 translate="no"><a href="/play/${g.id}">${g.title}</a></h3><p>${g.action}</p><a class="text-link" href="/play/${g.id}">${g.kind==='concept'?'Try the concept':'Play now'} <span>→</span></a></div></article>`;
function home(){
document.body.classList.add('landing-page');
app.innerHTML=`${nav()}<main id="main"><section class="hero" aria-labelledby="hero-title"><div class="hero-copy"><div class="hero-intro"><p class="hero-note"><span class="live-dot"></span> Movement games for kids and adults</p><h1 id="hero-title">Games that get<br><span>you moving.</span></h1><p class="hero-description">A quick play break, powered by your body.</p><p class="hero-privacy">No login needed to play. Camera tracking stays on your device.</p><a class="text-link" href="#arcade">Take me to the arcade ${arrow}</a></div><article class="first-game" aria-labelledby="first-game-title"><div class="first-game-heading"><div><p class="kicker">Start here · five squats</p><h2 id="first-game-title" translate="no">Motion Quest</h2></div><img src="${games.find(g=>g.id==='motion-quest').cover.src}" alt="${games.find(g=>g.id==='motion-quest').cover.alt}" width="1536" height="1024" decoding="async"></div><p>Squat to charge. Stand to cast. Defeat the guardian in five moves.</p><a class="button primary hero-cta" href="/play/motion-quest">Start five squats ${arrow}</a><p class="first-game-note">Camera + space to move. A guide shows you how.</p></article><div class="tracking-preload" id="tracking-preload" aria-label="Movement controls preparation"></div></div></section>
<section class="arcade-section section" id="arcade" aria-labelledby="arcade-title"><div class="section-head"><div><p class="kicker">Feature games</p><h2 id="arcade-title">PICK A GAME.<br><span>GET MOVING.</span></h2></div><p>Choose a game below.<br>Each one shows you how to play.</p></div><div class="control-filters" role="group" aria-label="Camera framing"><button type="button" data-control-filter="all" aria-pressed="true">All games</button><button type="button" data-control-filter="upper-body" aria-pressed="false">Upper body</button><button type="button" data-control-filter="full-body" aria-pressed="false">Full body</button></div><p class="control-filter-note" role="status">Choose by camera framing. Each game shows the body parts it needs.</p><div class="game-grid">${games.filter(g=>g.section==='feature').map(gameCard).join('')}</div><details class="other-games" id="other-games"><summary>Other games</summary><p>More experiments and small games to explore.</p><div class="game-grid">${games.filter(g=>g.section==='other').map(gameCard).join('')}</div></details><p class="arcade-footnote">Anonymous play counts and active time are sent to this site. Camera images stay on your device.</p><p class="arcade-footnote">For camera games, use a recent version of Chrome or Edge on a computer. Check each game’s illustrated guide for its movement controls and any available demo mode.</p></section>
<section class="why-section section" id="why"><div class="why-title"><p class="kicker">Why movement games</p><h2>MAKE TIME<br><span>FOR ACTIVE</span><br>PLAY.</h2><div class="spring-mark" aria-hidden="true">↗</div></div><div class="why-copy"><p class="lead">A fun way to fit more movement<br>into your day.</p><p>We’re building games for kids and adults who want to get up and move. Your camera follows your movements, so a squat can power a spell and a jump can clear an obstacle.</p><p>Play for a break from homework, between meetings, or whenever you feel like a game. The goal is simple: make physical activity something you look forward to.</p><a class="text-link" href="#arcade">Choose a game <span>→</span></a></div></section>
<section class="how-section section"><div class="section-head"><h2>READY IN<br>THREE STEPS.</h2><p>You need a camera<br>and space to move comfortably.</p></div><ol class="steps"><li><span>1</span><div><h3>Pick a game.</h3><p>Choose a game and clear enough room to move comfortably.</p></div></li><li><span>2</span><div><h3>Set up your camera.</h3><p>Turn on your camera and follow the setup steps so the game can recognise your movements. Tracking stays on your device.</p></div></li><li><span>3</span><div><h3>Start moving.</h3><p>Follow the game’s instructions and play at your own pace. Your camera turns off when you finish or leave.</p></div></li></ol></section>

<section class="share-section section"><div class="share-art" aria-hidden="true"><div class="clip-shape"><span>WATCH<br>THAT<br>JUMP.</span><i>▶</i></div><span class="share-arrow">↗</span></div><div><p class="kicker">Your game clips</p><h2>SAVE YOUR<br><span>FAVORITE</span><br>MOMENTS.</h2><p>Play a game. Watch your replay, play again, or send it to a friend. Replays stay on this device until you choose to upload. Download videos you want to keep.</p><a class="button dark" href="/library">See my clips ${arrow}</a><p class="small-note">Games record automatically on this device. You choose what to share.</p></div></section>
<section class="illustration-section" aria-label="Playground illustration"><div class="playground" id="playground"><img src="/assets/playground.png" alt="A blue player and orange dinosaur leap through a bright floating playground." loading="lazy" decoding="async" width="1536" height="768"><canvas id="hero-motion" aria-hidden="true"></canvas><span id="landing-status" role="status"></span><button class="playground-poke" id="poke" aria-label="Launch a playground jump">Try a jump <span>↗</span></button><button class="motion-toggle" id="motion-toggle" aria-pressed="false">Pause motion</button><span class="scene-caption">Playground illustration · games are above</span></div></section>
<details class="about-build" id="built"><summary>About Hopmodo</summary><section class="built-section section"><div class="built-heading"><p class="kicker">How we built it</p><h2>BUILDING<br>THE ARCADE<br><span>WITH ASTRA.</span></h2><p>Our team builds the games.<br>Astra in Codex helps us design, code, and test.</p></div><div class="build-notes"><article><span class="note-tag">Design and code</span><h3>From an idea to a working page.</h3><p>We used Astra with the Impeccable design skill to try layouts, write the interface, and bring our games into one arcade. A separate agent generated the playground artwork while work on the page continued.</p></article><article><span class="note-tag">Movement controls</span><h3>How a movement becomes a game action.</h3><div class="pipeline"><span>Camera</span><b>→</b><span>Landmarks</span><b>→</b><span>Movement</span><b>→</b><span>Game</span></div><p>MediaPipe estimates body positions using your camera, on your device. Each game turns those positions into controls: completed squats in Motion Quest and relative torso movement in Jump Game.</p></article><article><span class="note-tag">Testing and iteration</span><h3>Build it, try it, improve it.</h3><p>Astra reads the code, makes changes, and runs automated checks. We can give feedback during a task, such as making the page bolder or making a game easier to find. We still need people to try the movement controls and tell us what works.</p><details><summary>A closer look at the build</summary><p>The build used parallel agent tasks for artwork, browser checks for the play and recording flows, and a separate design review. These checks help catch software and layout problems; they don’t tell us how accurately the camera recognises every player. <a class="text-link" href="https://developers.openai.com/api/docs/guides/latest-model" target="_blank" rel="noopener">Astra documentation ↗</a></p><p>Games share a common format for body positions and completed actions. That keeps tracking separate from game rules and helps prevent one movement from scoring twice. The arcade adds game selection and automatic on-device replays. When gallery sharing is enabled, published clips are stored in Google Cloud Storage.</p><p>The games encourage movement; they don’t assess exercise technique or measure calories. Concept previews are labeled because their camera controls aren’t built yet.</p></details></article></div></section></details>
<section class="final-invite"><p>Got a few minutes?</p><h2>LET’S PLAY.</h2><a class="button primary" href="#arcade">Take me to the arcade ${arrow}</a></section></main>${footer()}`;
app.querySelectorAll('[data-control-filter]').forEach(button=>button.addEventListener('click',()=>{
 const category=button.dataset.controlFilter;
 app.querySelectorAll('[data-control-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
 app.querySelectorAll('[data-control-category]').forEach(card=>{card.hidden=category!=='all'&&card.dataset.controlCategory!==category;});
 const others=app.querySelector('#other-games');others.hidden=category==='full-body';if(category==='upper-body')others.open=true;
 app.querySelector('.control-filter-note').textContent=category==='upper-body'?'Upper-body tracking. Check the framing guide: some games also need hips in view.':category==='full-body'?'Full-body tracking. Keep shoulders through ankles visible.':'Choose by camera framing. Each game shows the body parts it needs.';
}));
installGameGuides(app,games);
document.querySelectorAll('[data-preview]').forEach(c=>drawPreview(c,c.dataset.preview));setupPlayground();mountTrackingLoader(document.querySelector('#tracking-preload'));
}
function play(id){
const g=games.find(g=>g.id===id||g.aliases?.includes(id));if(!g){app.innerHTML=`${nav()}<main id="main" class="utility"><h1>Game not found.</h1><a class="button primary" href="/#arcade">Back to the arcade →</a></main>${footer()}`;return;}
if(g.id!==id)history.replaceState(null,'',`/play/${g.id}${location.search}${location.hash}`);
if(g.kind==='playable'){mountGame(app,g);return;}
document.documentElement.classList.add('clay-play');
app.innerHTML=`${nav()}<main id="main" class="play-page"><div class="play-heading"><a class="back" href="/#arcade">← All games</a><h1>${g.title}</h1><p>${g.description}</p></div><section class="concept-stage"><img class="concept-cover" src="${g.cover.src}" alt="${g.cover.alt}" width="1536" height="1024"><p class="concept-label">Interactive concept · button simulation · no camera</p><div class="concept-score"><strong id="pop-score">0</strong> / 10 pops</div><div id="pop-field"><button id="pop-target" aria-label="Pop the orbit">✳</button></div><p id="pop-status" role="status">Tap the star ten times. This preview uses buttons; camera controls are planned.</p><button class="button primary" id="pop-restart">Start again ↻</button></section></main>${footer()}`;
const share=document.createElement('button');share.type='button';share.className='game-share-trigger';share.dataset.textShare='';app.querySelector('.play-heading').append(share);mountGameShareButton(share,g);
startConcept({onChange:frame=>{conceptFrame=frame;for(const notify of listeners)notify();}});
let conceptFrame=null;const listeners=new Set();mountPlayStats(g,{readFrame:()=>conceptFrame,subscribe:fn=>{listeners.add(fn);return()=>listeners.delete(fn);}});
}
const path=location.pathname;
const invitationLanguage=new URLSearchParams(location.search).get('lang');
if(['en','zh'].includes(invitationLanguage))saveLanguage(invitationLanguage);
if(path.startsWith('/play/'))play(path.split('/')[2]);
else if(path==='/admin/games'){app.innerHTML=`${nav()}<main class="utility section" id="main"></main>${footer()}`;renderGameStats(app.querySelector('main'));}
else if(path==='/library'||path==='/gallery'||path==='/shared'||path.startsWith('/clips/')){
app.innerHTML=`${nav()}<main class="utility section" id="main"><div id="content"></div></main>${footer()}`;
if(path==='/library')renderLibrary(document.querySelector('#content'));
else if(path==='/shared')renderShared(document.querySelector('#content'));
else if(path==='/gallery')renderGallery(document.querySelector('#content'));
else renderClip(document.querySelector('#content'),path.split('/')[2]);
}else home();
// index.html ships the home canonical; route pages served from the same shell point at themselves.
const canonical=document.querySelector('link[rel="canonical"]');
if(canonical)canonical.href=SITE_URL+(path.replace(/\/+$/,'')||'/');

mountAccountNav();

const navigation = document.querySelector('header.nav');
if (navigation) navigation.insertBefore(languageControl(document, 'site-language'), navigation.querySelector('.nav-play'));
localizeDocument();
