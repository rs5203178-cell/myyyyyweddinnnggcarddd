import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export {gsap,ScrollTrigger}
export const isMobile=()=>typeof window!=='undefined'&&(window.matchMedia('(pointer:coarse)').matches||innerWidth<768)
export const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
// Reveals [data-r] (fade/translate), [data-clip] (clip-path), [data-par] (desktop parallax). Fully reverted on unmount.
export function useReveal(){const ref=useRef(null)
  useLayoutEffect(()=>{if(reduced())return;const ctx=gsap.context(()=>{
    gsap.utils.toArray('[data-r]').forEach(el=>gsap.from(el,{y:isMobile()?24:48,opacity:0,rotationX:isMobile()?0:-22,scale:isMobile()?1:.96,transformPerspective:900,transformOrigin:'50% 100%',duration:1.2,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}))
    gsap.utils.toArray('[data-clip]').forEach(el=>gsap.fromTo(el,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.4,ease:'power3.inOut',scrollTrigger:{trigger:el,start:'top 85%',once:true}}))
    gsap.utils.toArray('[data-flip]').forEach(el=>gsap.fromTo(el,{rotationY:isMobile()?-40:-70,opacity:0,transformPerspective:1100},{rotationY:0,opacity:1,duration:1.6,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%',once:true}}))
    if(!isMobile())gsap.utils.toArray('[data-par]').forEach(el=>gsap.to(el,{yPercent:parseFloat(el.dataset.par)||-12,ease:'none',scrollTrigger:{trigger:el,scrub:true}}))
  },ref);return()=>ctx.revert()},[]);return ref}
export function useCountdown(target){const[now,setNow]=useState(Date.now())
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[])
  const d=target-now;if(d<=0)return{done:true,days:0,hours:0,minutes:0,seconds:0}
  return{done:false,days:Math.floor(d/864e5),hours:Math.floor(d/36e5)%24,minutes:Math.floor(d/6e4)%60,seconds:Math.floor(d/1e3)%60}}
