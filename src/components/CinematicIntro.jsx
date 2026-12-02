import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {wedding as w} from '../config/wedding'
import {isMobile,reduced,gsap} from '../hooks/hooks'
import {Play} from 'lucide-react'
import {music} from '../hooks/useMusic'
export default function CinematicIntro(){const v=useRef(null);const[ended,setEnded]=useState(false),[blocked,setBlocked]=useState(false)
  const h=useRef(null),box=useRef(null)
  useLayoutEffect(()=>{if(isMobile()||reduced())return;const x=gsap.context(()=>{const st={trigger:h.current,start:'top top',end:'bottom top',scrub:true}
    gsap.to(v.current,{scale:1.2,ease:'none',scrollTrigger:st});gsap.to(box.current,{y:-90,opacity:0,ease:'none',scrollTrigger:st})},h);return()=>x.revert()},[])
  const src=isMobile()?w.video.mobile:w.video.desktop
  useEffect(()=>{const el=v.current;if(!el)return;if(reduced()){setEnded(true);return}
    el.play().catch(()=>setBlocked(true));const t=setTimeout(()=>setEnded(true),6500);return()=>clearTimeout(t)},[])
  const open=()=>{music.play();const el=v.current;setBlocked(false);el&&el.play().catch(()=>setEnded(true));document.getElementById('couple')?.scrollIntoView({behavior:'smooth'})}
  return <header ref={h} className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-emerald-950">
    <video ref={v} className="absolute inset-0 h-full w-full object-cover" src={src} poster={w.video.poster} muted playsInline preload="metadata" onEnded={()=>setEnded(true)} aria-hidden="true"/>
    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-emerald-950/20"/>
    <div ref={box} className="absolute inset-0 flex flex-col items-center justify-end pb-[max(3.5rem,env(safe-area-inset-bottom))] px-6 text-center">
      <p className="eyebrow mb-3 transition-opacity duration-1000" style={{opacity:ended?1:0}}>With the blessings of Allah</p>
      <h1 className="h1 gold text-[clamp(2.4rem,9vw,6rem)] transition-all duration-[1600ms]" style={{opacity:ended?1:0,transform:ended?'none':'translateY(24px)'}}>Mohammad Sajid <span className="font-light">&amp;</span> Naziya Parveen</h1>
      <p className="mt-3 mb-8 tracking-[.4em] text-[.75rem] text-gold-soft uppercase transition-opacity duration-[2000ms]" style={{opacity:ended?1:0}}>7 · 8 January 2027</p>
      <button className="btn bg-emerald-950/50" onClick={open}>{blocked&&<Play size={14}/>}Open Invitation</button>
    </div></header>}
