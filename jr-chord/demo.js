'use strict';
const el=id=>document.getElementById(id);
const chords=[
['Cmaj9',48,52,55,59,62],['E7alt',40,50,56,60,65],['Am9',45,52,55,59,60],['D13sus4',38,48,55,59,64],
['Gm11',43,50,53,57,60],['C13',48,52,58,62,69],['Fmaj9',41,52,55,57,60],['Fm9',41,51,55,56,60],
['Em9',40,47,55,62,66],['A7alt',45,55,61,65,70],['Dm11',50,53,60,64,67],['G13',43,53,59,64,69],
['Fmaj9♯11',41,52,55,57,59,60],['E♭7♭9',39,49,55,58,64],['Am11',45,55,60,62,64],['G13sus4',43,53,60,64,69]];
let current, voice='obervave', category='All';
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
function stop(){player.pause();el('clip').pause()}
function play(name){
 stop();
 player.src=track(name);
 const request=player.src;
 player.play().catch(e=>{if(e.name!=='AbortError'&&player.src===request)el('notes').textContent='Tap again to retry'});
}
document.querySelectorAll('[data-voice]').forEach(b=>b.onclick=()=>{
 if(b.dataset.voice===voice)return;
 stop();voice=b.dataset.voice;
 document.querySelectorAll('[data-voice]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.voice===voice));
 select(current);
});
for(const row of [12,8,4,0])for(let n=row;n<row+4;n++){
 const [label,...notes]=chords[n],b=document.createElement('button');
 const num=String(n+1).padStart(2,'0');
 b.textContent=label;b.dataset.num=num;b.setAttribute('aria-label','Pad '+num+' '+label);
 b.onclick=()=>{
  el('pads').querySelector('.on')?.classList.remove('on');b.classList.add('on');
  el('symbol').textContent=label;
  el('notes').textContent=notes.map(i=>'C D♭ D E♭ E F G♭ G A♭ A B♭ B'.split(' ')[i%12]).join(' ');
  play('pad'+n);
 };
 el('pads').append(b);
}
el('clip').onplay=()=>player.pause();
el('stop').onclick=stop;
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function select(p){
 current=p;
 const audio=el('clip');
 audio.pause();
 player.pause();audio.src=track(p.image.slice(0,-4));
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
