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
 tick();document.dispatchEvent(new Event("translate"))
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
function bilingual(el,cn,english){
 el.dataset.cn=cn;el.dataset.en=english
 el.textContent=en?english:cn
}
const weather=$('#conditions'),locate=$('#locate')
if(weather){
 const status=(...labels)=>bilingual(weather,...labels)
 function requestWeather(){
  if(!navigator.geolocation||!isSecureContext)return status('定位需要 HTTPS 和浏览器支持','Location requires HTTPS and browser support')
  locate.disabled=true
  status('正在定位…','Locating…')
  navigator.geolocation.getCurrentPosition(async({coords})=>{
   const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),10000)
   try{
    const query=new URLSearchParams({latitude:coords.latitude.toFixed(2),longitude:coords.longitude.toFixed(2),current:'temperature_2m,weather_code,wind_speed_10m'})
    const res=await fetch('https://api.open-meteo.com/v1/forecast?'+query,{signal:abort.signal,referrerPolicy:'no-referrer'})
    if(!res.ok)throw Error()
    const {temperature_2m:t,weather_code:c,wind_speed_10m:w}=(await res.json()).current
    if(![t,c,w].every(Number.isFinite))throw Error()
    const names=c===0?['晴','Clear']:c<=3?['多云','Cloudy']:c<=48?['雾','Fog']:c>=95?['雷暴','Thunderstorm']:c>=71&&c<=77||c>=85?['雪','Snow']:['雨','Rain']
    status(t+' °C · '+names[0]+' · 风速 '+w+' km/h',t+' °C · '+names[1]+' · Wind '+w+' km/h')
   }catch{status('天气暂时不可用','Weather unavailable')}
   finally{clearTimeout(timer);locate.disabled=false}
  },err=>{
   locate.disabled=false
   if(err.code===1)status('请在浏览器中允许定位','Allow location in your browser')
   else status('未能获取位置','Location unavailable')
  },{timeout:10000,maximumAge:600000})
 }
 locate.onclick=requestWeather
 requestWeather()
}
for(const block of all('article figure.highlight,article pre:not(figure pre)')){
 const source=block.querySelector('.code pre,code')||block
 const copy=document.createElement('button'),bar=document.createElement('div')
 bar.className='codebar'
 const lang=block.querySelector('code')?.className.match(/language-([\w+-]+)/)?.[1]||[...block.classList].find(c=>c!=='highlight')||'code'
 bar.textContent=lang.replace(/^language-/,'')
 bilingual(copy,'复制','Copy')
 bar.append(copy);block.before(bar)
 copy.onclick=async()=>{
  const lines=[...source.querySelectorAll('.line')]
  const value=lines.length?lines.map(line=>line.textContent).join('\n'):source.innerText
  try{
   if(!navigator.clipboard)throw Error()
   await navigator.clipboard.writeText(value)
   bilingual(copy,'已复制','Copied')
  }catch{
   const range=document.createRange();range.selectNodeContents(source)
   getSelection().removeAllRanges();getSelection().addRange(range)
   bilingual(copy,'已选中，请手动复制','Selected · copy manually')
  }
  setTimeout(()=>bilingual(copy,'复制','Copy'),2200)
 }
}
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const nav=$('nav')
function slide(){
 const from=nav.dataset.side==='en'?0:100,to=en?0:100
 nav.dataset.side=en?'en':'cn'
 if(from===to||reduced.matches)return
 nav.getAnimations({subtree:true}).forEach(a=>a.cancel())
 nav.animate([from,(from+to)/2,to+(to-from)*.07,to].map((x,i)=>({
  transform:'translateX('+x+'%) scale(' + [1,1.24,.96,1][i]+','+[1,.86,1.04,1][i]+')'
 })),{duration:430,easing:'ease-out',pseudoElement:'::before'})
}
nav.dataset.side=en?'en':'cn'
document.addEventListener('translate',slide)
// Rounded rectangle normals, Snell refraction and a displacement texture.
// Recompute only when the window changes size.
const panels=all('main>section,main>aside>section')
function lens(panel,i){
 if(!CSS.supports('backdrop-filter','url("#lens")'))return
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('width','0');svg.setAttribute('height','0')
 svg.style.position='absolute';svg.setAttribute('aria-hidden','true')
 svg.innerHTML='<defs><filter id="lens'+i+'" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%"><feImage preserveAspectRatio="none" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="34" xChannelSelector="R" yChannelSelector="G"/></filter></defs>'
 body.append(svg)
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 function update(){
  const w=canvas.width=panel.offsetWidth,h=canvas.height=panel.offsetHeight
  if(!w||!h)return
  const r=Math.min(32,w/2,h/2),data=ctx.createImageData(w,h)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const dx=x-Math.max(r,Math.min(w-r,x)),dy=y-Math.max(r,Math.min(h-r,y))
   const len=Math.hypot(dx,dy),edge=Math.max(0,Math.min(1,(len-r+19)/19))
   const a=Math.asin(edge*.97),b=Math.asin(Math.sin(a)/1.48)
   const shift=13*Math.tan(a-b)/(len||1)*255/34,k=4*(y*w+x)
   data.data[k]=128-dx*shift;data.data[k+1]=128-dy*shift;data.data[k+3]=255
  }
  ctx.putImageData(data,0,0)
  svg.querySelector('feImage').setAttribute('href',canvas.toDataURL())
  panel.style.backdropFilter='url("#lens'+i+'") blur(3px) saturate(128%)'
 }
 new ResizeObserver(update).observe(panel)
}
panels.forEach(lens)
const restore=$('#restore'),soft=$('#soft')
if(soft){
 soft.value=sessionStorage.getItem('island-softness')??soft.value
 soft.oninput=()=>{
  $('output').textContent=soft.value+'%'
  sessionStorage.setItem('island-softness',soft.value)
 }
 soft.oninput()
}
let layer=1,aim=null
const outline=document.createElement('div')
outline.className='target'
const clamp=(x,max)=>Math.max(8,Math.min(x,max))
const bounds=(p,x,y)=>[clamp(x,innerWidth-p.offsetWidth-8),clamp(y,innerHeight-p.offsetHeight-58)]
function stopAim(){
 aim=null;outline.remove();body.classList.remove('aiming')
}
const resets=panels.map(panel=>{
 const handle=panel.querySelector('h2')
 let slot,x,y,frame,last,vx,vy,stretch
 function place(){
  ;[x,y]=bounds(panel,x,y)
  panel.style.translate=x+'px '+y+'px'
 }
 function reset(){
  cancelAnimationFrame(frame);stopAim()
  slot?.remove();slot=null
  panel.classList.remove('floating')
  for(const prop of ['translate','transform','width','z-index'])panel.style.removeProperty(prop)
  panel.getAnimations().forEach(a=>a.cancel())
  restore.hidden=!$('.floating')
 }
 function collision(axis,step){
  const w=panel.offsetWidth,h=panel.offsetHeight
  const nx=x+(axis==='x'?step:0),ny=y+(axis==='y'?step:0)
  for(const other of panels){
   if(other===panel)continue
   const r=other.getBoundingClientRect()
   if(nx>=r.right||nx+w<=r.left||ny>=r.bottom||ny+h<=r.top)continue
   const horizontal=axis==='x'
   const start=horizontal?x:y,end=start+(horizontal?w:h)
   if(step>0?end>(horizontal?r.left:r.top)+.5:start<(horizontal?r.right:r.bottom)-.5)continue
   const deformation=Math.min(.15,Math.abs(step)*.025)*soft.value/100
   if(!reduced.matches&&deformation){
    const k=1-deformation
    other.animate([{transform:'none'},{transform:'scale('+(horizontal?k:1/k)+','+(horizontal?1/k:k)+')'},{transform:'none'}],{duration:310,easing:'ease-out'})
   }
   return true
  }
  return false
 }
 function step(now){
  const dt=Math.max(.15,Math.min(2,(now-last)/16.67));last=now
  const n=Math.max(1,Math.ceil(Math.hypot(vx,vy)*dt/5))
  let impact=0
  for(let i=0;i<n;i++){
   const dx=vx*dt/n
   if(collision('x',dx)||bounds(panel,x+dx,y)[0]!==x+dx){vx*=-.32;impact=-1}
   else x+=dx
   const dy=vy*dt/n
   if(collision('y',dy)||bounds(panel,x,y+dy)[1]!==y+dy){vy*=-.32;impact=1}
   else y+=dy
  }
  place()
  const speed=Math.hypot(vx,vy),damping=.84**dt
  vx*=damping;vy*=damping
  const factor=soft.value/100
  stretch=impact?impact*.17*factor:stretch*.68+Math.min(.055,speed*.002)*factor*(Math.abs(vx)>Math.abs(vy)?1:-1)
  panel.style.transform='scale('+(1+stretch)+','+(1-stretch)+')'
  if(speed>.08||Math.abs(stretch)>.001)frame=requestAnimationFrame(step)
  else panel.style.transform=''
 }
 function move(e){
  if(!aim||aim.id!==e.pointerId||aim.panel!==panel)return
  const dx=e.clientX-aim.px,dy=e.clientY-aim.py
  if(!aim.moved&&Math.hypot(dx,dy)<4)return
  aim.moved=true
  const [tx,ty]=bounds(panel,aim.x+dx,aim.y+dy)
  aim.tx=tx;aim.ty=ty
  outline.style.cssText='left:'+tx+'px;top:'+ty+'px;width:'+panel.offsetWidth+'px;height:'+panel.offsetHeight+'px'
  if(!outline.isConnected)body.append(outline)
 }
 handle.onpointerdown=e=>{
  if(e.button||aim)return
  cancelAnimationFrame(frame);panel.style.transform=''
  const r=panel.getBoundingClientRect()
  aim={panel,id:e.pointerId,px:e.clientX,py:e.clientY,x:r.left,y:r.top}
  handle.setPointerCapture(e.pointerId);body.classList.add('aiming')
  if(slot)panel.style.zIndex=++layer
 }
 handle.onpointermove=move
 handle.onlostpointercapture=e=>{if(aim?.id===e.pointerId)stopAim()}
 handle.onpointerup=e=>{
  if(aim?.id!==e.pointerId)return
  move(e)
  const target=aim;stopAim()
  if(!target.moved)return
  const r=panel.getBoundingClientRect()
  if(!slot){
   slot=document.createElement('div')
   slot.style.cssText='width:'+r.width+'px;height:'+r.height+'px;margin-top:'+getComputedStyle(panel).marginTop
   panel.before(slot)
   panel.style.width=r.width+'px';panel.classList.add('floating')
   panel.style.zIndex=++layer;restore.hidden=false
  }
  x=r.left;y=r.top
  // Geometric damping sums to the requested displacement in free space.
  vx=(target.tx-x)*.16;vy=(target.ty-y)*.16;stretch=0
  last=performance.now()
  panel.style.translate=x+'px '+y+'px'
  if(reduced.matches){for(let i=0;i<55;i++){step(last+16.67);cancelAnimationFrame(frame)}panel.style.transform=''}
  else frame=requestAnimationFrame(step)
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
 addEventListener('resize',()=>{if(width!==innerWidth){width=innerWidth;resetAll()}})
 addEventListener('keydown',e=>{if(e.key==='Escape')resetAll()})
}
