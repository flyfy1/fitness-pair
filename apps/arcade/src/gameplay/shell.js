import {mountConversationControls} from './controls.js';
import {mountRecording} from './recording.js';
import {mountGameFeedback} from './feedback.js';
import {mountDebugReport} from './debug-report.js';
import './shell.css';
import '../../../../packages/gameplay/play-style.css';
import {mountPlayStats} from './play-stats.js';
import {mountGameShareButton} from '../game-sharing.js';
import {trackGameRound} from '../analytics.js';

export function mountGame(container,game){
 document.body.classList.add('game-mode');
 document.documentElement.classList.add('clay-play');
 container.innerHTML=`<main id="main" class="game-play" aria-label="${game.title}">
  <iframe id="game-frame" src="${game.path}" title="${game.title} game" allow="camera; microphone; fullscreen; web-share" referrerpolicy="same-origin"></iframe>
  <div class="game-replay-tools"><a class="back" href="/#arcade">← Back to the arcade</a><div class="record-bar" id="record-panel"></div></div>
  <section class="local-result" id="local-result" hidden></section><div id="game-feedback-root"></div><div id="debug-report-root"></div></main>`;
 const frame=container.querySelector('#game-frame');
 let recorder=null;const reload=()=>recorder?.onGameReload();frame.addEventListener('load',reload);
 const runtime=game.createAdapter(frame);
 const stats=mountPlayStats(game,runtime,{onRound:name=>trackGameRound(name,game.id)});
 runtime.configureHost({homeURL:'/#arcade',recordingNote:'Your game and camera view record automatically during gameplay, with game sound when available. Only the latest two videos stay on this device; replays keep the latest 90 seconds at normal speed. Conversation recording is optional. Anonymous play counts and active time are sent to this site. Video is uploaded only when you choose to share.'});
 recorder=mountRecording(game,runtime,{panel:container.querySelector('#record-panel'),result:container.querySelector('#local-result'),onReturnToGame:()=>{frame.focus({preventScroll:true});frame.scrollIntoView({behavior:'instant',block:'start'});}});
 const feedback=mountGameFeedback(game,runtime,{container:container.querySelector('#game-feedback-root'),stopGame:()=>{debug.stop();stats.dispose('stopped');frame.removeEventListener('load',controls);frame.removeEventListener('load',reload);disposeControls();const replay=recorder.stopRound();runtime.dispose();frame.src='about:blank';return replay;}});
 const debug=mountDebugReport(game,runtime,recorder,{container:container.querySelector('#debug-report-root')});
 let disposeControls=()=>{};
 function controls(){
  disposeControls();
  const doc=frame.contentDocument;if(!doc?.body)return;
  let disposeSharing=()=>{};
  const disposeCommon=mountConversationControls(doc,element=>{recorder.connectControls(element);feedback.connectControls(element);debug.connectControls(element);disposeSharing=mountGameShareButton(element.querySelector('[data-share-game]'),game);});
  disposeControls=()=>{disposeSharing();disposeCommon();};
 }
 frame.addEventListener('load',controls);if(frame.contentDocument?.readyState==='complete')controls();
 let disposed=false;
 function dispose(){if(disposed)return;disposed=true;stats.dispose();frame.removeEventListener('load',controls);frame.removeEventListener('load',reload);disposeControls();debug.dispose();feedback.dispose();recorder.dispose();runtime.dispose();window.removeEventListener('pagehide',dispose);frame.src='about:blank';document.body.classList.remove('game-mode');document.documentElement.classList.remove('clay-play');}
 window.addEventListener('pagehide',dispose);return {runtime,dispose};
}
