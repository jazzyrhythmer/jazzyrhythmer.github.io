const $ = s => document.querySelector(s)
const views = [
 ['learning','Start with the busiest part.','Open your mix. JR MASTER finds the loudest eight seconds. Keep that selection or move it to the hook, then press Learn. Try another style on the same analysis without starting over.'],
 ['eq','See what Tone changes.','The grey curve shows the style at 100%. The violet curve includes the corrections for your mix and your Tone adjustment. Compare the two before you add more top end.'],
 ['stereo','Check the centre.','Listen in mono for the kick, bass and lead vocal. Use Side to hear the parts that differ between left and right, then return to stereo to set Width.'],
 ['white-studio','Check the finished track.','Read integrated loudness, true peak and maximum gain reduction together. Compare Original and Master with Level match on, then choose the bit depth and export a WAV.']
]
const buttons = document.querySelectorAll('.switches button')
buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
 const [file,title,body]=views[i]
 $('.walk img').src=$('.walk a').href='media/'+file+'.png'
 $('.walk img').alt='JR MASTER · '+b.textContent
 $('.walk h3').textContent=title
 $('.walk p').textContent=body
})
let ctx,tracks,master=false,playing=false,origin=0
const canvas=$('canvas'), paint=canvas.getContext('2d')
function draw(){
 const pos=playing ? ((ctx.currentTime-origin)%10+10)%10/10 : 0
 paint.clearRect(0,0,1100,206)
 peaks.forEach((v,i)=>{
  paint.fillStyle=i/peaks.length<pos?'#f4edda':master?'#c1acff':'#9291a5'
  paint.fillRect(i*5,103-v,3,v*2)
 })
 if(playing) requestAnimationFrame(draw)
}
function select(m){
 master=m
 $('#mix').setAttribute('aria-pressed',!m)
 $('#master').setAttribute('aria-pressed',m)
 $('output').textContent=m?'Master · −9.9 LUFS'+($('#match').checked?' · matched':''):'Original · −18.7 LUFS'
 tracks?.forEach(({gain},i)=>gain.gain.setTargetAtTime(i===+m?(m&&$('#match').checked?10**(-8.85/20):1):0,ctx.currentTime,.008))
 if(!playing)draw()
}
$('#master').onclick=()=>select(true)
$('#mix').onclick=()=>select(false)
$('#match').onchange=()=>select(master)
$('#play').onclick=async function(){
 this.disabled=true
 try {
  ctx??=new AudioContext()
  await ctx.resume()
  if(playing){
   tracks.forEach(t=>t.source.stop())
   playing=false
   this.textContent='▶ Play'
   return
  }
  this.textContent='Loading…'
  tracks??=await Promise.all(['mix','master'].map(async name=>{
   const r=await fetch('media/'+name+'.wav')
   if(!r.ok)throw Error()
   const buffer=await ctx.decodeAudioData(await r.arrayBuffer())
   const gain=ctx.createGain()
   gain.gain.value=0
   gain.connect(ctx.destination)
   return {gain,buffer}
  }))
  select(master)
  origin=ctx.currentTime+.04
  tracks.forEach(t=>{
   t.source=ctx.createBufferSource()
   t.source.buffer=t.buffer
   t.source.loop=true
   t.source.connect(t.gain)
   t.source.start(origin)
  })
  playing=true
  this.textContent='■ Stop'
  draw()
 }catch{
  this.textContent='Retry'
  $('output').textContent='Audio unavailable. Please try again.'
 }finally{this.disabled=false}
}
const peaks=[96, 65, 45, 42, 35, 28, 25, 32, 27, 22, 17, 22, 19, 19, 51, 21, 10, 7, 7, 5, 14, 77, 50, 40, 42, 42, 42, 37, 20, 15, 12, 18, 17, 14, 78, 64, 50, 35, 62, 45, 37, 53, 57, 38, 28, 41, 37, 37, 37, 30, 25, 13, 8, 7, 7, 77, 46, 47, 39, 39, 30, 25, 32, 30, 21, 18, 24, 20, 24, 60, 21, 12, 7, 5, 5, 13, 81, 60, 41, 40, 41, 36, 39, 18, 16, 14, 19, 16, 14, 85, 51, 40, 31, 26, 22, 18, 52, 58, 37, 29, 38, 38, 32, 35, 30, 25, 60, 46, 32, 18, 86, 68, 56, 39, 32, 31, 25, 33, 23, 20, 19, 24, 21, 22, 54, 22, 10, 8, 6, 4, 13, 76, 49, 39, 46, 41, 40, 40, 20, 17, 12, 18, 16, 13, 62, 64, 47, 35, 73, 48, 33, 56, 51, 37, 30, 43, 40, 37, 35, 29, 27, 14, 8, 7, 6, 77, 57, 52, 35, 36, 28, 25, 32, 22, 19, 19, 20, 18, 20, 58, 21, 12, 6, 6, 4, 3, 86, 48, 41, 30, 46, 40, 36, 18, 17, 13, 19, 19, 13, 78, 56, 49, 35, 28, 24, 19, 53, 50, 32, 27, 41, 37, 32, 37, 35, 28, 58, 53, 28, 16]
draw()
