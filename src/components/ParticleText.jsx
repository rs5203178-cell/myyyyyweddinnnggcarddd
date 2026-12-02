import {useEffect,useRef} from 'react'
import {isMobile,reduced} from '../hooks/hooks'
// Names made of gold dust. Dust drifts in when scrolled into view; touch / move over it to scatter, it floats back.
const smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
const mix=(a,b,t)=>Math.round(a+(b-a)*t)
const pack=(r,g,b)=>((255<<24)|(b<<16)|(g<<8)|r)>>>0
export default function ParticleText({lines,label}){
  const wrap=useRef(null),cv=useRef(null)
  useEffect(()=>{
    const canvas=cv.current,box=wrap.current,ctx=canvas.getContext('2d'),still=reduced(),mob=isMobile()
    let W=0,H=0,CW=0,CH=0,dpr=1,sz=1,n=0,hx,hy,x,y,vx,vy,dl,col,fb,b32,raf=0,vis=false,t0=0,ready=false,settled=false,alive=true
    const ptr={x:-999,y:-999,on:false}
    function build(atHome){
      W=Math.max(200,Math.round(box.clientWidth))
      const FONT='"Cormorant Garamond",serif',meas=document.createElement('canvas').getContext('2d')
      const spec=l=>({t:l.t,s:l.scale||1,it:!!l.italic})
      const L=lines.map(spec)
      const w100=Math.max(...L.map(l=>{meas.font=`${l.it?'italic ':''}500 100px ${FONT}`;return meas.measureText(l.t).width*l.s}))
      const fs=Math.min(W*.94/w100*100,mob?96:140),gap=fs*.1
      const hs=L.map(l=>fs*l.s*1.0);H=Math.round(hs.reduce((a,b)=>a+b,0)*1.04+gap*(L.length-1)+fs*.25)
      dpr=Math.min(window.devicePixelRatio||1,mob?1.5:2)
      CW=Math.round(W*dpr);CH=Math.round(H*dpr);canvas.width=CW;canvas.height=CH;canvas.style.height=H+'px'
      sz=Math.max(1,Math.round((mob?1.6:1.4)*dpr));fb=ctx.createImageData(CW,CH);b32=new Uint32Array(fb.data.buffer)
      // draw text mask
      const off=document.createElement('canvas');off.width=W;off.height=H;const o=off.getContext('2d',{willReadFrequently:true})
      o.fillStyle='#fff';o.textAlign='center';o.textBaseline='middle'
      let yy=fs*.12+hs[0]/2;L.forEach((l,i)=>{o.font=`${l.it?'italic ':''}500 ${fs*l.s}px ${FONT}`;o.fillText(l.t,W/2,yy);if(L[i+1])yy+=hs[i]/2+gap+hs[i+1]/2})
      const d=o.getImageData(0,0,W,H).data,cell=mob?2.1:1.7,tmp=[]
      for(let py=0;py<H;py+=cell)for(let px=0;px<W;px+=cell){
        const a=d[((Math.floor(py))*W+Math.floor(px))*4+3]/255
        if(a>.35&&Math.random()<.9){
          const t=Math.pow(Math.random(),1.3),hi=Math.random()<.1
          tmp.push([px+Math.random()*cell,py+Math.random()*cell,hi?pack(255,246,220):pack(mix(184,236,t),mix(146,217,t),mix(63,164,t))])}
      }
      n=tmp.length
      hx=new Float32Array(n);hy=new Float32Array(n);x=new Float32Array(n);y=new Float32Array(n);vx=new Float32Array(n);vy=new Float32Array(n);dl=new Float32Array(n);col=new Uint32Array(n)
      for(let i=0;i<n;i++){const t=tmp[i];hx[i]=t[0];hy[i]=t[1];col[i]=t[2]
        if(atHome||still){x[i]=hx[i];y[i]=hy[i]}else{const a=Math.random()*6.283,r=60+Math.random()*260;x[i]=hx[i]+Math.cos(a)*r;y[i]=hy[i]+Math.sin(a)*r*.7+70}
        dl[i]=Math.random()*1.2}
      ready=true;if(!atHome)t0=performance.now();draw(0,true)
    }
    function draw(el,all){
      b32.fill(0)
      for(let i=0;i<n;i++){
        if(!all&&el<dl[i])continue
        const px=(x[i]*dpr)|0,py=(y[i]*dpr)|0
        if(px<0||py<0||px+sz>CW||py+sz>CH)continue
        for(let j=0;j<sz;j++){const o=(py+j)*CW+px;for(let k=0;k<sz;k++)b32[o+k]=col[i]}
      }
      ctx.putImageData(fb,0,0)
    }
    function frame(t){
      raf=0;if(!alive||!vis||!ready)return
      const el=(t-t0)/1000,R=mob?58:80,R2=R*R
      for(let i=0;i<n;i++){
        if(el<dl[i])continue
        const tx=hx[i]+Math.sin(el*1.4+hy[i]*.07)*.45,ty=hy[i]+Math.cos(el*1.2+hx[i]*.07)*.45
        vx[i]=(vx[i]+(tx-x[i])*.05)*.86;vy[i]=(vy[i]+(ty-y[i])*.05)*.86
        if(ptr.on){const dx=x[i]-ptr.x,dy=y[i]-ptr.y,d2=dx*dx+dy*dy
          if(d2<R2&&d2>.01){const d=Math.sqrt(d2),f=(1-d/R)*(1-d/R)*5;vx[i]+=dx/d*f;vy[i]+=dy/d*f}}
        x[i]+=vx[i];y[i]+=vy[i]}
      draw(el,false);raf=requestAnimationFrame(frame)
    }
    const run=()=>{if(!raf&&vis&&ready&&!still)raf=requestAnimationFrame(frame)}
    const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis){if(!settled){settled=true;if(ready)t0=performance.now()}run()}else if(raf){cancelAnimationFrame(raf);raf=0}},{threshold:.2});io.observe(box)
    const mv=e=>{const b=canvas.getBoundingClientRect();ptr.x=(e.clientX-b.left)*(W/b.width);ptr.y=(e.clientY-b.top)*(H/b.height);ptr.on=true},offp=()=>{ptr.on=false}
    const EV=['pointerleave','pointerup','pointercancel']
    if(!still){canvas.addEventListener('pointermove',mv);canvas.addEventListener('pointerdown',mv);EV.forEach(k=>canvas.addEventListener(k,offp))}
    let rw=0,built=false;const ro=new ResizeObserver(()=>{const w=Math.round(box.clientWidth);if(w&&w!==rw){rw=w;if(built){build(true);run()}}});ro.observe(box)
    ;(document.fonts&&document.fonts.load?document.fonts.load('500 100px "Cormorant Garamond"').catch(()=>{}):Promise.resolve()).then(()=>{if(!alive)return;built=true;build(false);if(settled)t0=performance.now();run()})
    return()=>{alive=false;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();canvas.removeEventListener('pointermove',mv);canvas.removeEventListener('pointerdown',mv);EV.forEach(k=>canvas.removeEventListener(k,offp))}
  },[])
  return <div ref={wrap} className="mx-auto w-full max-w-4xl"><h2 className="sr-only">{label}</h2><canvas ref={cv} aria-hidden="true" style={{display:'block',width:'100%',touchAction:'pan-y'}}/></div>}
