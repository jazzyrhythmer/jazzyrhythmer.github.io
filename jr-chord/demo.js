'use strict';
const el=id=>document.getElementById(id);
const chords=[
['Cmaj9',48,52,55,59,62],['E7alt',40,50,56,60,65],['Am9',45,52,55,59,60],['D13sus4',38,48,55,59,64],
['Gm11',43,50,53,57,60],['C13',48,52,58,62,69],['Fmaj9',41,52,55,57,60],['Fm9',41,51,55,56,60],
['Em9',40,47,55,62,66],['A7alt',45,55,61,65,70],['Dm11',50,53,60,64,67],['G13',43,53,59,64,69],
['Fmaj9♯11',41,52,55,57,59,60],['E♭7♭9',39,49,55,58,64],['Am11',45,55,60,62,64],['G13sus4',43,53,60,64,69]];
let current, voice=document.querySelector('.unit [data-voice][aria-pressed=true]').dataset.voice, category='All';
const styles={
 'Soul & R&B':["alternative-rnb", "neo-soul", "gospel", "neo-soul-after-dark", "quiet-storm", "gospel-moves"],
 'Jazz & Latin':["jazz-funk", "bossa-nova", "modern-jazz", "modal-jazz", "samba-jazz", "acid-jazz", "city-fusion"],
 'Beats':["future-beats", "hip-hop", "jazz-hop", "trap", "lo-fi", "tape-beats", "broken-beat"],
 'Dance':["boogie-funk", "deep-house", "soulful-house", "techno", "uk-garage", "liquid-dnb", "cosmic-disco"],
 'Global':["afrobeat", "afrobeats", "roots-dub"],
 'Pop & Ambient':["pop", "ambient-chamber"]
};
const player=new Audio();
const track=name=>'jr-chord/audio/'+voice+'-'+name+'.m4a';
const pitchNames='C D♭ D E♭ E F G♭ G A♭ A B♭ B'.split(' ');
const sharpNames='C C♯ D D♯ E F F♯ G G♯ A A♯ B'.split(' ');
let shift=0;
function nameAt(n){
 const pc=(n+shift+12)%12;
 if(!shift&&pc===6)return 'F♯';
 return ([2,4,7,9,11].includes((shift+12)%12)?sharpNames:pitchNames)[pc];
}
function padAt(index){
 const [symbol,...midi]=chords[index];
 return [nameAt(midi[0])+symbol.replace(/^[A-G][♭♯]?/,''),...midi.map(n=>n+shift)];
}
pitchNames.forEach((name,i)=>el('demo-key').add(new Option(name,String(i))));
const types={Maj:[0,4,7],Min:[0,3,7],Sus:[0,5,7],Dim:[0,3,6]};
const colors=new Map([['6',9],['m7',10],['M7',11],['9',14]]);
const active=new Set(['M7','9']);
let root=0,quality='Maj',lastPad=0,hasPlayed=false;
let context,output,sounding,revision=0;
// Fetch compressed samples on intent. Only create an audio context on a gesture.
const samples=new Map(),banks=new Map();
function prepare(sound){
 if(!samples.has(sound)){
  samples.set(sound,fetch('jr-chord/audio/'+sound+'-concert.m4a')
   .then(response=>{if(!response.ok)throw Error('Unavailable');return response.arrayBuffer()})
   .catch(error=>{samples.delete(sound);throw error}));
 }
 return samples.get(sound);
}
function warm(){prepare(voice).catch(()=>{})}
document.querySelector('.unit').addEventListener('pointerenter',warm,{once:true});
document.querySelector('.demo-deck').addEventListener('focusin',warm);
function bank(sound){
 if(!banks.has(sound)){
  const request=prepare(sound).then(bytes=>context.decodeAudioData(bytes.slice(0)))
   .catch(error=>{banks.delete(sound);samples.delete(sound);throw error});
  banks.set(sound,request);
 }
 return banks.get(sound);
}
function releaseKeys(){
 revision++;
 if(!sounding)return;
 const {sources,bus}=sounding,now=context.currentTime;
 bus.gain.setTargetAtTime(0,now,.012);
 sources.forEach(source=>source.stop(now+.08));
 sounding=null;
}
async function strike(notes){
 stop();
 const ticket=revision;
 try{
  if(!context){
   context=new AudioContext({latencyHint:'interactive'});
   output=context.createWaveShaper();
   output.curve=Float32Array.from({length:4097},(_,i)=>{
    const x=i/2048-1;
    return Math.abs(x)<.65?x:Math.sign(x)*(.65+.24*Math.tanh((Math.abs(x)-.65)/.24));
   });
   output.connect(context.destination);
  }
  const [,buffer]=await Promise.all([context.resume(),bank(voice)]);
  if(ticket!==revision)return;
  const bus=context.createGain(),sources=[];
  bus.gain.value=({obervave:1.39,fmini:1.49,fm106:1.20})[voice]/Math.sqrt(notes.length);
  bus.connect(output);
  sounding={sources,bus};
  const at=context.currentTime;
  for(const note of notes){
   const source=context.createBufferSource();
   source.buffer=buffer;
   source.connect(bus);
   source.start(at,(note-33)*2.25,2.25);
   sources.push(source);
  }
 }catch{
  if(ticket===revision){releaseKeys();el('notes').textContent='Tap again to retry'}
 }
}
function display(label,notes){
 el('symbol').textContent=label;
 // Spell stacked thirds by letter, so A major reads A C♯ E, not A D♭ E.
 const letters='CDEFGAB',natural=[0,2,4,5,7,9,11];
 const degrees=[0,0,0,2,2,3,4,4,0,5,6,6,0,0,1];
 el('notes').textContent=notes.map(n=>{
  const letter=(letters.indexOf(nameAt(root)[0])+degrees[n-notes[0]])%7;
  const delta=(n-natural[letter]+6)%12-6;
  if(Math.abs(delta)>1)return pitchNames[n%12];
  return letters[letter]+(delta===1?'♯':delta===-1?'♭':'');
 }).join(' ');
}
function suffix(){
 const base={Maj:'',Min:'m',Sus:'sus4',Dim:'dim'}[quality];
 const ninth=active.has('9'),six=active.has('6'),major=active.has('M7');
 const seventh=major||active.has('m7');
 const ext=seventh?(major?'maj':'')+(ninth?'9':'7')+(six?'(13)':''):
  six?(ninth?'6/9':'6'):ninth?'add9':'';
 if(quality==='Sus')return ext+'sus4';
 if(quality==='Dim'&&active.has('m7'))return 'm'+(ninth?'9':'7')+'♭5'+(six?'(13)':'');
 if(quality==='Dim'&&six&&!major)return 'dim7'+(ninth?'(9)':'');
 return base+ext;
}
function updatePlay(audible){
 const notes=[...types[quality],...[...colors].filter(([name])=>active.has(name)).map(([,interval])=>interval)].map(i=>48+shift+root+i);
 display(nameAt(root)+suffix(),notes);
 for(const b of el('quality').children)b.setAttribute('aria-pressed',b.textContent===quality);
 for(const b of el('colors').children)b.setAttribute('aria-pressed',active.has(b.textContent));
 for(const b of el('roots').children)b.classList.toggle('on',hasPlayed&&b.textContent===nameAt(root));
 if(audible)strike(notes);
}
// Trigger on contact, but keep native keyboard and assistive clicks.
function performancePad(button,action){
 button.addEventListener('pointerdown',event=>{
  if(event.button===0)action();
 });
 button.onclick=event=>{
  if(event.detail===0||!window.PointerEvent)action();
  else if(context?.state==='suspended')context.resume().catch(()=>{});
 };
}
function key(group,label,action){
 const b=document.createElement('button');
 b.type='button';b.textContent=label;
 if(group==='roots')performancePad(b,action);else b.onclick=action;
 el(group).append(b);
 return b;
}
for(const name of Object.keys(types))key('quality',name,()=>{quality=name;updatePlay(hasPlayed)});
for(const name of colors.keys()){
 const b=key('colors',name,()=>{
  if(active.has(name))active.delete(name);
  else{
   if(name==='m7')active.delete('M7');
   if(name==='M7')active.delete('m7');
   active.add(name);
  }
  updatePlay(hasPlayed);
 });
 b.setAttribute('aria-label',{'6':'Sixth',m7:'Minor seventh',M7:'Major seventh','9':'Ninth'}[name]);
}
pitchNames.forEach((name,i)=>key('roots',nameAt(i),()=>{root=i;hasPlayed=true;updatePlay(true)}));
const tabs=[el('play-tab'),el('sets-tab')];
const playTip=()=> 'Tap '+nameAt(0)+' to play a chord. Switch between Maj and Min to hear the difference.';
const playPrompt=el('pattern').textContent;
function showPad(index){
 const [label,...notes]=padAt(index);
 el('symbol').textContent=label;
 el('notes').textContent=notes.map(i=>nameAt(i-shift)).join(' ');
}
function switchMode(tab){
 stop();
 for(const item of tabs){
  const selected=item===tab;
  item.tabIndex=selected?0:-1;
  item.setAttribute('aria-selected',selected);
  el(item.getAttribute('aria-controls')).toggleAttribute('inert',!selected);
 }
 const build=tab===tabs[0];
 el('pattern').textContent=build?playPrompt:'Tap any chord pad';
 el('play-tip').textContent=build?playTip():'Start with pad 01 at the bottom left. Tap 02, 03 and 04 in order to play a progression.';
 warm();
 if(build)updatePlay(false);else showPad(lastPad);
}
tabs.forEach((tab,i)=>{
 tab.onclick=()=>switchMode(tab);
 tab.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const next=tabs[e.key==='Home'?0:e.key==='End'?1:1-i];
  next.focus();switchMode(next);
 };
});
updatePlay(false);
function stop(){releaseKeys();player.pause();el('clip').pause()}
function play(name){
 stop();
 player.src=track(name);
 const request=player.src;
 player.play().catch(e=>{if(e.name!=='AbortError'&&player.src===request)el('notes').textContent='Tap again to retry'});
}
document.querySelectorAll('[data-voice]').forEach(b=>b.onclick=()=>{
 if(b.dataset.voice===voice)return;
 stop();voice=b.dataset.voice;
 if(b.closest('.unit'))warm();
 document.querySelectorAll('[data-voice]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.voice===voice));
 select(current);
});
for(const row of [12,8,4,0])for(let n=row;n<row+4;n++){
 const [label]=padAt(n),b=document.createElement('button');
 const num=String(n+1).padStart(2,'0');
 b.textContent=label;b.dataset.num=num;b.setAttribute('aria-label','Pad '+num+' '+label);
 performancePad(b,()=>{
  el('pads').querySelector('.on')?.classList.remove('on');b.classList.add('on');
  lastPad=n;showPad(n);
  strike(padAt(n).slice(1));
 });
 el('pads').append(b);
}
el('demo-key').onchange=event=>{
 stop();
 const tonic=Number(event.target.value);
 shift=tonic>6?tonic-12:tonic;
 Array.from(el('roots').children).forEach((button,i)=>button.textContent=nameAt(i));
 for(const button of el('pads').children){
  const [name]=padAt(Number(button.dataset.num)-1);
  button.textContent=name;
  button.setAttribute('aria-label','Pad '+button.dataset.num+' '+name);
 }
 if(el('play-grid').hasAttribute('inert'))showPad(lastPad);
 else {updatePlay(false);el('play-tip').textContent=playTip()}
};
el('clip').onplay=()=>{releaseKeys();player.pause()};
el('stop').onclick=()=>{stop();hasPlayed=false;if(!el('play-grid').hasAttribute('inert'))updatePlay(false)};
window.addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function select(p){
 current=p;
 const audio=el('clip');
 audio.pause();
 releaseKeys();player.pause();audio.src=track(p.image.slice(0,-4));
 audio.setAttribute('aria-label',p.name+' · '+p.phrase);

 el('art').src='jr-chord/images/'+p.image;
 el('speed').textContent=p.low+'–'+p.high+' BPM';
 el('name').textContent=p.name;el('idea').textContent=p.idea;
 el('example').textContent=p.collection+' / '+p.phrase;
 el('hear').textContent='▶ Play '+p.symbol;
 for(const b of el('covers').children)b.setAttribute('aria-pressed',b.title===p.name);
}
function filterPacks(){
 const match=category==='All'?packList:packList.filter(p=>styles[category].includes(p.image.slice(0,-4)));
 for(const b of el('filters').children)b.setAttribute('aria-pressed',b.textContent===category);
 el('total').textContent=match.length+' packs';
 el('covers').replaceChildren();
 el('pick').hidden=!match.length;
 if(!match.length){stop();el('covers').textContent='No match. Try another genre.';return;}
 for(const p of match){
  const b=document.createElement('button'),img=new Image();
  img.src='jr-chord/images/'+p.image;img.alt=p.name;b.title=p.name;
  b.append(img);b.onclick=()=>{
   select(p);
   const card=el('pick');
   if(matchMedia('(max-width:820px)').matches){
    card.focus({preventScroll:true});
    card.scrollIntoView({block:'start'});
   }
  };el('covers').append(b);
 }
 select(match.includes(current)?current:match[0]);
}
for(const label of ['All',...Object.keys(styles)]){
 const b=document.createElement('button');b.textContent=label;
 b.onclick=()=>{category=label;filterPacks()};el('filters').append(b);
}
el('hear').onclick=()=>play('hit-'+current.image.slice(0,-4));
filterPacks();

el('back-packs').onclick=()=>{
 const selected=el('covers').querySelector('[aria-pressed=true]');
 selected?.focus({preventScroll:true});
 selected?.scrollIntoView({block:'center'});
};
