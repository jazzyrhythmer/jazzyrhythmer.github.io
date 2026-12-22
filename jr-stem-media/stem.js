const $ = selector => document.querySelector(selector);
const lesson = [
  ['region','Selecting a region on the waveform',$('#lesson h3').textContent,$('#lesson p').textContent],
  ['mixer','JR STEM mixer with Drums muted','Keep the chords.','Mute Drums and Bass to leave the voice and harmony. Hold A/B to compare the mix with the original, then resample it or move straight to Chop.'],
  ['pads','The sixteen pads and numbered chop markers','Play the phrase back.','Choose Auto to find attacks, or use Lazy to tap out slice points as the loop plays. Trigger the pads in a new order with your fingers or a MIDI controller.'],
  ['fine','Adjusting the start and end of a single pad','Trim one hit at a time.','Select a pad and open Trim. Move IN to the attack and listen to the tail as you adjust OUT. The other pads keep their start and end points.']
];
function group(selector,select){
  const buttons = [...document.querySelectorAll(selector+' button')];
  buttons.forEach((button,i)=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    select(i);
  });
}
group('.switches',i=>{
  const [file,alt,h,p]=lesson[i];
  $('#screen').src=$('#zoom').href='jr-stem-media/'+file+'.png';
  $('#screen').alt=alt;
  $('#lesson h3').textContent=h;
  $('#lesson p').textContent=p;
});
const canvas=$('canvas'), pen=canvas.getContext('2d'), play=$('#play'), statusLine=$('#state');
const matrix=[[1,0,0,0],[0,0,1,1],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
let ctx, buffers, voices=[], mode=0, start=0, frame, pending=false, peaks=[];
function draw(){
  const progress=voices.length ? Math.max(0,ctx.currentTime-start)%5/5 : 0;
  pen.clearRect(0,0,1120,230);
  for(let i=0;i<16;i++){
    pen.fillStyle=i%4?'#22232c':'#414050';
    pen.fillRect(i*70,0,2,230);
  }
  peaks[mode]?.forEach((v,i)=>{
    pen.fillStyle=i/280<progress?'#ffa379':'#b9baff';
    pen.fillRect(i*4,115-v,3,2*v);
  });
  if(voices.length){
    pen.fillStyle='#ffa379';pen.fillRect(progress*1120,0,4,230);
    frame=requestAnimationFrame(draw);
  }
}
function levels(){
  voices.forEach(({gain},i)=>gain.gain.setTargetAtTime(matrix[mode][i],ctx.currentTime,.008));
}
group('.choices',i=>{mode=i;levels();if(!voices.length)draw()});
function stop(){
  voices.forEach(({src})=>src.stop());
  voices=[];cancelAnimationFrame(frame);draw();
  play.textContent='▶  Play loop';statusLine.textContent='2 bars · 0:05';
}
play.onclick=async()=>{
  if(voices.length)return stop();
  if(pending)return;
  pending=true;play.disabled=true;play.textContent='Loading…';
  try{
    ctx??=new AudioContext();
    await ctx.resume();
    buffers??=await Promise.all(['demo','Drums','Bass','Other'].map(async name=>{
      const res=await fetch('jr-stem-media/'+name+'.wav');
      if(!res.ok)throw Error('audio');
      return ctx.decodeAudioData(await res.arrayBuffer());
    }));
    if(document.hidden)return stop();
    voices=buffers.map(buffer=>{
      const src=ctx.createBufferSource(),gain=ctx.createGain();
      src.buffer=buffer;src.loop=true;gain.gain.value=0;
      src.connect(gain).connect(ctx.destination);
      return {src,gain};
    });
    levels();start=ctx.currentTime+.04;
    voices.forEach(({src})=>src.start(start));
    play.textContent='■  Stop';statusLine.textContent='Looping · 0:05';draw();
  }catch{
    stop();statusLine.textContent='Audio unavailable. Try again.';
  }finally{pending=false;play.disabled=false;}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
fetch('jr-stem-media/peaks.json').then(r=>r.json()).then(data=>{peaks=data;if(!voices.length)draw()}).catch(()=>draw());
