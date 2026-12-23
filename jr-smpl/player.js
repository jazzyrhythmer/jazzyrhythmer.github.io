'use strict';
const $ = id => document.getElementById(id);
const scenes = [
 ['Sample','Start with a sound.','Record into an empty pad, bring in audio from Files or resample a performance. Play sixteen pads at a time and switch banks to reach all 64.','capture'],
 ['Sample + FX','Keep the pads in reach.','In SAMPLE, tap PERFORM FX next to REPEAT. Eight XY pads replace the waveform and the knobs switch to FX. Play a snare with one hand and sweep DELAY with the other. Tap PERFORM FX again to return, or hold it for a quick fill.','flip','QUICK'],
 ['Trim','Keep the attack.','Pinch to zoom into the waveform. Move START just before the hit and audition the cut on the pad. Link neighbouring chops to move a shared boundary.','trim'],
 ['Sequence','Give the loop a second life.','Play a pattern, queue another and listen for the change. Switch to STEPS for tight drum edits or ROLL to move individual notes. Build the arrangement in SONG.','patterns'],
 ['Steps','Place the ghost notes.','Add a quiet snare just before the backbeat. Hold the step to set its trigger rule, then try a different velocity in the roll.','steps'],
 ['Roll','Find the bass line.','Select the instrument pad. Draw notes against the drums, then drag the edge of a note to leave a little more air before the next kick.','roll'],
 ['Perform','Play the effects.','Bring in an effect for one phrase. Move across the XY pad, switch it out on the downbeat and reach the quick controls from SAMPLE when you need the drums under your fingers.','perform'],
 ['Mixer','Make room for the kick.','Balance the pads, shape a drum bus with inserts and check the main output before printing the mix.','mix']
];
function button(box,name,run) {
 const b=document.createElement('button');
 b.type='button';b.textContent=name;b.setAttribute('aria-pressed','false');
 b.onclick=()=>{for(const item of box.children)item.setAttribute('aria-pressed',String(item===b));run(b)};
 box.append(b);return b;
}
scenes.forEach(([name,title,desc,chapter,screen])=>{
 const b=button($('views'),name,()=>{
  smplScreens.show($('screen'),screen || name.toUpperCase(),'JR SMPL '+name+' screen');
  $('lesson').querySelector('h3').textContent=title;
  $('lesson').querySelector('p').textContent=desc;
  $('lesson').querySelector('a').href='manual/#'+chapter;
 });
 if(screen==='QUICK'){
  const showQuick=()=>{if(location.hash==='#quick-fx' && b.getAttribute('aria-pressed')!=='true')b.click()};
  window.addEventListener('hashchange',showQuick);
  document.querySelector('a[href="#quick-fx"]').addEventListener('click',showQuick);
  showQuick();
 }
 if(name==='Trim' && location.hash!=='#quick-fx')b.click();
});
const audio=$('audio');
let current=editions[0];
function choose(p,play) {
 const changed=current!==p;
 current=p;
 if(changed){audio.pause();audio.src='media/'+p.key+'.m4a'}
 $('cover').src='media/'+p.key+'.png';$('cover').alt=p.name+' cover';
 $('now').querySelector('h3').textContent=p.name;
 $('now').querySelector('span').textContent=(p===editions[0]?'Included':'Optional')+' / '+p.subtitle+' / '+p.patterns+' patterns';
 $('sound').textContent=p.description;
 audio.setAttribute('aria-label',p.name+' drum preview');
 if(play){if(!changed&&!audio.paused)audio.pause();else audio.play().catch(e=>{if(current===p&&e.name!=='AbortError')$('player-status').textContent='Press play in the player to try again.'})}
 state();
}
const heroPlay=$('preview');
heroPlay.onclick=()=>choose(editions[0],true);
function state(){
 const listening=current===editions[0]&&!audio.paused;
 heroPlay.textContent=listening?'Ⅱ  Pause Lobby Wax':'▶  Play Lobby Wax';
 heroPlay.setAttribute('aria-pressed',String(listening));
 for(const b of $('sleeves').children){
 const selected=current.key===b.dataset.key,playing=selected&&!audio.paused;
 b.setAttribute('aria-pressed',String(selected));
 b.querySelector('span').textContent=(playing?'Ⅱ  ':'▶  ')+b.dataset.title;
 b.setAttribute('aria-label',(playing?'Pause ':'Play ')+b.dataset.title);
 }
}
audio.onplay=()=>{$('player-status').textContent='';state()}; audio.onpause=audio.onended=state;
audio.onerror=()=>{$('player-status').textContent='Preview unavailable. Select another pack or try again.'};
for(const genre of ['All','Hip Hop','R&B','Funk','UKG','Jungle','House','Techno']){
 const b=button($('genres'),genre,()=>{
 $('sleeves').replaceChildren();
 for(const p of editions.filter(p=>genre==='All'||p.genres.includes(genre.toUpperCase()))){
 const cover=button($('sleeves'),'',()=>choose(p,true));
 cover.dataset.key=p.key;cover.dataset.title=p.name;
 const img=new Image();img.src='media/'+p.key+'.png';img.alt='';img.loading='lazy';
 cover.append(img,document.createElement('span'));
 }
 state();
 });
 if(genre==='All')b.click();
}
choose(current,false);
