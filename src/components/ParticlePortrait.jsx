import {useEffect,useRef} from 'react'
import {isMobile,reduced} from '../hooks/hooks'
// Photo -> thousands of true-colour dust particles. They assemble when scrolled into view and scatter away from a finger / mouse, then drift back.
// `src` = pre-masked brightness map (decides where dots go), `colorSrc` = colour photo (decides each dot's colour).
const smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
const load=u=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=u})
export default function ParticlePortrait({src,colorSrc,alt}){
  const wrap=useRef(null),cv=useRef(null)
  useEffect(()=>{
    const canvas=cv.current,box=wrap.current,ctx=canvas.getContext('2d'),still=reduced(),mob=isMobile()
    let W=0,H=0,CW=0,CH=0,dpr=1,sz=1,n=0,hx,hy,x,y,vx,vy,dl,col,frameBuf,buf32,raf=0,vis=false,t0=0,dens=null,clr=null,ready=false,settled=false,alive=true
    const ptr={x:-999,y:-999,on:false}
    function build(atHome){
      if(!dens)return
      W=Math.max(180,Math.round(box.clientWidth));H=Math.round(W*1.25)
      dpr=Math.min(window.devicePixelRatio||1,mob?1.5:2)
      CW=Math.round(W*dpr);CH=Math.round(H*dpr);canvas.width=CW;canvas.height=CH;canvas.style.height=H+'px'
      sz=Math.max(1,Math.round((mob?1.5:1.3)*dpr))
      frameBuf=ctx.createImageData(CW,CH);buf32=new Uint32Array(frameBuf.data.buffer)
      const cell=mob?2.6:1.9,cols=Math.floor(W/cell),rows=Math.floor(H/cell)
      const grab=im=>{const o=document.createElement('canvas');o.width=cols;o.height=rows;const c=o.getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0,cols,rows);return c.getImageData(0,0,cols,rows).data}
      const dd=grab(dens),cd=grab(clr),tmp=[]
      for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
        const k=(r*cols+c)*4,l=dd[k]/255,fade=1-smooth(.84,1,r/rows)
        if(l>.04&&Math.random()<Math.pow(l,1.1)*.9*fade)tmp.push([(c+Math.random())*cell,(r+Math.random())*cell,(255<<24)|(cd[k+2]<<16)|(cd[k+1]<<8)|cd[k]])
      }
      n=tmp.length
      hx=new Float32Array(n);hy=new Float32Array(n);x=new Float32Array(n);y=new Float32Array(n);vx=new Float32Array(n);vy=new Float32Array(n);dl=new Float32Array(n);col=new Uint32Array(n)
      for(let i=0;i<n;i++){const t=tmp[i];hx[i]=t[0];hy[i]=t[1];col[i]=t[2]>>>0
        if(atHome||still){x[i]=hx[i];y[i]=hy[i]}else{const a=Math.random()*6.283,r=70+Math.random()*280;x[i]=hx[i]+Math.cos(a)*r;y[i]=hy[i]+Math.sin(a)*r+90}
        dl[i]=Math.random()*1.1}
      ready=true;if(!atHome)t0=performance.now()
      draw(0,true)
    }
    function draw(el,all){
      buf32.fill(0)
      for(let i=0;i<n;i++){
        if(!all&&el<dl[i])continue
        const px=(x[i]*dpr)|0,py=(y[i]*dpr)|0
        if(px<0||py<0||px+sz>CW||py+sz>CH)continue
        for(let j=0;j<sz;j++){const o=(py+j)*CW+px;for(let k=0;k<sz;k++)buf32[o+k]=col[i]}
      }
      ctx.putImageData(frameBuf,0,0)
    }
    function frame(t){
      raf=0;if(!alive||!vis||!ready)return
      const el=(t-t0)/1000,R=mob?62:80,R2=R*R
      for(let i=0;i<n;i++){
        if(el<dl[i])continue
        const tx=hx[i]+Math.sin(el*1.3+hy[i]*.06)*.5,ty=hy[i]+Math.cos(el*1.1+hx[i]*.06)*.5
        vx[i]=(vx[i]+(tx-x[i])*.045)*.87;vy[i]=(vy[i]+(ty-y[i])*.045)*.87
        if(ptr.on){const dx=x[i]-ptr.x,dy=y[i]-ptr.y,d2=dx*dx+dy*dy
          if(d2<R2&&d2>.01){const d=Math.sqrt(d2),f=(1-d/R)*(1-d/R)*5;vx[i]+=dx/d*f;vy[i]+=dy/d*f}}
        x[i]+=vx[i];y[i]+=vy[i]}
      draw(el,false);raf=requestAnimationFrame(frame)
    }
    const run=()=>{if(!raf&&vis&&ready&&!still)raf=requestAnimationFrame(frame)}
    const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis){if(!settled){settled=true;if(ready)t0=performance.now()}run()}else if(raf){cancelAnimationFrame(raf);raf=0}},{threshold:.15});io.observe(box)
    const pos=e=>{const b=canvas.getBoundingClientRect();ptr.x=(e.clientX-b.left)*(W/b.width);ptr.y=(e.clientY-b.top)*(H/b.height);ptr.on=true}
    const mv=e=>{pos(e)},off=()=>{ptr.on=false}
    if(!still){canvas.addEventListener('pointermove',mv);canvas.addEventListener('pointerdown',mv);['pointerleave','pointerup','pointercancel'].forEach(k=>canvas.addEventListener(k,off))}
    let rw=0;const ro=new ResizeObserver(()=>{const w=Math.round(box.clientWidth);if(w&&w!==rw){const first=!rw;rw=w;if(!first&&dens){build(true);run()}}});ro.observe(box)
    Promise.all([load(src),load(colorSrc||src)]).then(([a,b])=>{if(!alive)return;dens=a;clr=b;build(false);if(settled)t0=performance.now();run()}).catch(()=>{})
    return()=>{alive=false;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();canvas.removeEventListener('pointermove',mv);canvas.removeEventListener('pointerdown',mv);['pointerleave','pointerup','pointercancel'].forEach(k=>canvas.removeEventListener(k,off))}
  },[src,colorSrc])
  return <div ref={wrap} className="nana-portrait"><canvas ref={cv} role="img" aria-label={alt}/></div>}
