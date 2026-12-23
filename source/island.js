const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], body=document.body
let en=localStorage.lang==='en'
function tick(){
 if(!$('#clock'))return
 const m=Math.floor((Date.now()-Date.parse(body.dataset.start))/60000)
 $('#clock').textContent=m<0?(en?'Starts ':'启用日期 ')+body.dataset.start.slice(0,10):
 (en?'Running for ':'已运行 ')+Math.floor(m/1440)+(en?'d ':' 天 ')+Math.floor(m/60)%24+(en?'h ':' 时 ')+m%60+(en?'m':' 分')
}
function language(v){
 en=v;localStorage.lang=v?'en':'zh';document.documentElement.lang=v?'en':'zh-CN'
 body.classList.toggle('en',v)
 all('[data-en]').forEach(e=>{e.dataset.cn??=e.textContent;e.textContent=v?e.dataset.en:e.dataset.cn})
 tick()
}
language(en);setInterval(tick,15000)
all('nav button').forEach((e,i)=>e.onclick=()=>language(!i))
body.classList.toggle('dark',localStorage.mode==='dark')
$('#mode').onclick=()=>localStorage.mode=body.classList.toggle('dark')?'dark':'light'
const audio=$('audio'), tracks=all('.track')
if(audio){
 let current=0
 function play(i){
 tracks[current].classList.remove('active')
 if(i!==current)audio.src=tracks[i].dataset.src
 current=i;tracks[i].classList.add('active')
 audio.play().catch(()=>{tracks[i].classList.remove('active')})
 }
 tracks[0].classList.add('active')
 tracks.forEach((t,i)=>t.onclick=()=>play(i))
 audio.onended=()=>play((current+1)%tracks.length)
}
const panels=all('section'), restore=$('#restore')
let layer=1
const clamp=(n,max)=>Math.max(8,Math.min(n,max))
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const resets=panels.map(panel=>{
 const handle=panel.querySelector('h2')
 let slot,id,x,y,px,py,vx,vy,last,frame
 function place(){
  x=clamp(x,innerWidth-panel.offsetWidth-8)
  y=clamp(y,innerHeight-panel.offsetHeight-58)
  panel.style.translate=x+'px '+y+'px'
 }
 function reset(){
  cancelAnimationFrame(frame)
  id=null
  if(!slot)return
  slot.remove();slot=null
  panel.classList.remove('floating')
  for(const prop of ['translate','transform','width','z-index'])panel.style.removeProperty(prop)
  restore.hidden=!$('.floating')
 }
 function glide(t){
  const dt=Math.min(2,Math.max(.1,(t-last)/16.67));last=t
  x+=vx*dt;y+=vy*dt
  vx*=.85**dt;vy*=.85**dt
  place()
  const speed=Math.hypot(vx,vy)
  const stretch=Math.min(speed/160,.12)*Number(body.dataset.soft)
  panel.style.transform='scale('+(1+stretch)+','+(1-stretch)+')'
  if(speed>.15)frame=requestAnimationFrame(glide)
  else panel.style.transform=''
 }
 panel.addEventListener('pointerdown',()=>{if(slot)panel.style.zIndex=++layer})
 panel.onpointermove=e=>{
  if(e.pointerType==='touch')return
  const r=panel.getBoundingClientRect()
  panel.style.setProperty('--x',e.clientX-r.left+'px')
  panel.style.setProperty('--y',e.clientY-r.top+'px')
 }
 handle.onpointerdown=e=>{
  if(e.button||id!=null)return
  cancelAnimationFrame(frame);panel.style.transform=''
  id=e.pointerId;px=e.clientX;py=e.clientY;last=performance.now();vx=vy=0
  handle.setPointerCapture(id)
 }
 handle.onpointermove=e=>{
  if(e.pointerId!==id)return
  const dx=e.clientX-px,dy=e.clientY-py
  if(!slot){
   if(Math.hypot(dx,dy)<4)return
   const r=panel.getBoundingClientRect()
   x=r.left;y=r.top
   slot=document.createElement('div')
   slot.style.cssText='width:'+r.width+'px;height:'+r.height+'px;margin-top:'+getComputedStyle(panel).marginTop
   panel.before(slot)
   panel.style.width=r.width+'px';panel.classList.add('floating')
   panel.style.zIndex=++layer;restore.hidden=false
  }
  const t=performance.now(),dt=Math.max(1,(t-last)/16)
  vx=Math.max(-22,Math.min(22,dx/dt));vy=Math.max(-22,Math.min(22,dy/dt))
  x+=dx;y+=dy;px=e.clientX;py=e.clientY;last=t;place()
 }
 handle.onlostpointercapture=e=>{
  if(e.pointerId!==id)return
  id=null
  if(slot&&!reduced.matches&&performance.now()-last<85)frame=requestAnimationFrame(glide)
 }
 handle.ondblclick=reset
 new ResizeObserver(()=>{if(slot)place()}).observe(panel)
 addEventListener('resize',()=>{if(slot)place()})
 return reset
})
if(restore){
 const resetAll=()=>resets.forEach(fn=>fn())
 restore.onclick=resetAll
 let width=innerWidth
 addEventListener('resize',()=>{
  if(width!==innerWidth){width=innerWidth;resetAll()}
 })
 addEventListener('keydown',e=>{if(e.key==='Escape')resetAll()})
}
