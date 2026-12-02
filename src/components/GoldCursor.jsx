import {useEffect,useRef} from 'react'
import {reduced} from '../hooks/hooks'
// Laptop: glowing gold dot + trailing ring that swells over buttons, with a light sparkle trail and a burst on click.
// Phone/tablet (no cursor): gold ripple + sparkles where you tap, and a sparkle trail under your finger. Never blocks scrolling.
// Runs its animation loop only while something is visible, so it costs nothing when idle.
export default function GoldCursor(){
  const cv=useRef(null),dot=useRef(null),ring=useRef(null)
  useEffect(()=>{
    if(reduced())return
    const fine=matchMedia('(hover:hover) and (pointer:fine)').matches
    const canvas=cv.current,ctx=canvas.getContext('2d'),dotEl=dot.current,ringEl=ring.current
    let W=0,H=0,P=[],raf=0,mx=-100,my=-100,rx=-100,ry=-100,rs=1,ts=1,shown=false,acc=0,lx=null,ly=null
    const COL=['#fff6dc','#ecd9a4','#d4b46a','#f3e2a9']
    const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0)}
    size();addEventListener('resize',size)
    const star=(x,y,r,rot)=>{ctx.beginPath();for(let i=0;i<8;i++){const a=rot+i*Math.PI/4,q=i%2?r*.28:r;ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}ctx.closePath();ctx.fill()}
    const emit=(x,y,n,burst)=>{for(let i=0;i<n&&P.length<70;i++){const a=Math.random()*6.283,v=burst?1.2+Math.random()*2.6:.2+Math.random()*.7
      P.push({k:0,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v+(burst?0:.25),r:burst?3+Math.random()*4:2+Math.random()*3.2,l:1,d:burst?.018+Math.random()*.014:.02+Math.random()*.02,rot:Math.random()*3,c:COL[(Math.random()*COL.length)|0]})}}
    const ripple=(x,y)=>P.push({k:1,x,y,r:6,l:1})
    const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)}
    function loop(){raf=0;ctx.clearRect(0,0,W,H)
      for(let i=P.length-1;i>=0;i--){const p=P[i]
        if(p.k===1){p.r+=2.4;p.l-=.03;ctx.globalAlpha=Math.max(0,p.l)*.7;ctx.strokeStyle='#ecd9a4';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.stroke()}
        else{p.x+=p.vx;p.y+=p.vy;p.vx*=.96;p.vy*=.96;p.l-=p.d;p.rot+=.04;ctx.globalAlpha=Math.max(0,p.l);ctx.fillStyle=p.c;star(p.x,p.y,p.r*p.l+.5,p.rot)}
        if(p.l<=0)P.splice(i,1)}
      ctx.globalAlpha=1
      let moving=false
      if(fine){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;rs+=(ts-rs)*.16
        ringEl.style.transform=`translate3d(${rx}px,${ry}px,0) scale(${rs})`
        moving=Math.abs(mx-rx)>.2||Math.abs(my-ry)>.2||Math.abs(ts-rs)>.01}
      if(P.length||moving)raf=requestAnimationFrame(loop)}
    const cleanups=[()=>removeEventListener('resize',size)]
    const on=(t,e,f,o)=>{t.addEventListener(e,f,o);cleanups.push(()=>t.removeEventListener(e,f,o))}
    if(fine){
      document.documentElement.classList.add('gc')
      const show=v=>{shown=v;dotEl.style.opacity=ringEl.style.opacity=v?1:0}
      on(document,'pointermove',e=>{if(e.pointerType==='touch')return
        if(!shown){rx=mx=e.clientX;ry=my=e.clientY;show(true)}
        mx=e.clientX;my=e.clientY;dotEl.style.transform=`translate3d(${mx}px,${my}px,0)`
        if(lx!==null){acc+=Math.hypot(mx-lx,my-ly);if(acc>22){acc=0;emit(mx,my,1,false)}}lx=mx;ly=my
        ts=e.target.closest&&e.target.closest('a,button,[role=button],.btn,input,textarea,select,label')?2:(e.target.tagName==='CANVAS'?1.5:1);kick()},{passive:true})
      on(document,'pointerdown',e=>{if(e.pointerType==='touch')return;ripple(e.clientX,e.clientY);emit(e.clientX,e.clientY,10,true);kick()},{passive:true})
      on(document.documentElement,'mouseleave',()=>show(false));on(document.documentElement,'mouseenter',()=>show(true))
      cleanups.push(()=>document.documentElement.classList.remove('gc'))
    }else{
      on(window,'touchstart',e=>{for(const t of e.changedTouches){ripple(t.clientX,t.clientY);emit(t.clientX,t.clientY,8,true)};lx=null;acc=0;kick()},{passive:true})
      on(window,'touchmove',e=>{const t=e.touches[0];if(!t)return
        if(lx!==null){acc+=Math.hypot(t.clientX-lx,t.clientY-ly);if(acc>16){acc=0;emit(t.clientX,t.clientY,2,false);kick()}}lx=t.clientX;ly=t.clientY},{passive:true})
    }
    return()=>{cancelAnimationFrame(raf);cleanups.forEach(f=>f())}
  },[])
  return <><canvas ref={cv} aria-hidden="true" className="gc-canvas"/><i ref={ring} aria-hidden="true" className="gc-ring"/><i ref={dot} aria-hidden="true" className="gc-dot"/></>}
