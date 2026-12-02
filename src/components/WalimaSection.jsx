import {wedding as w} from '../config/wedding'
import EventSection from './EventSection'
import {useRef,useEffect} from 'react'
import {isMobile,reduced} from '../hooks/hooks'
export default function WalimaSection(){const v=useRef(null),lite=reduced()
  useEffect(()=>{const el=v.current;if(!el)return;const io=new IntersectionObserver(([e])=>e.isIntersecting?el.play().catch(()=>{}):el.pause(),{threshold:.2});io.observe(el);return()=>io.disconnect()},[])
  return <div className="relative">{lite?<div className="absolute inset-0 bg-gradient-to-b from-emerald-950 via-emerald-900/40 to-emerald-950" aria-hidden="true"/>:<video ref={v} src={isMobile()?w.video.ambientMobile:w.video.ambient} muted loop playsInline preload="metadata" disablePictureInPicture aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25"/>}
    <div className="relative [&>section]:bg-transparent"><EventSection e={w.walima} id="walima" dark={false}/></div></div>}
