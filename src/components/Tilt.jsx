import {useEffect,useRef} from 'react'
import {gsap} from '../hooks/hooks'
// Pointer-driven 3D tilt (desktop/fine pointers only; no cost on touch devices)
export default function Tilt({className='',children,max=7}){const r=useRef(null)
  useEffect(()=>{const el=r.current;if(!el||!matchMedia('(hover:hover) and (pointer:fine)').matches)return
    const rx=gsap.quickTo(el,'rotationX',{duration:.6,ease:'power3.out'}),ry=gsap.quickTo(el,'rotationY',{duration:.6,ease:'power3.out'});gsap.set(el,{transformPerspective:900})
    const mv=e=>{const b=el.getBoundingClientRect();ry(((e.clientX-b.left)/b.width-.5)*max*2);rx(-((e.clientY-b.top)/b.height-.5)*max*2)},lv=()=>{rx(0);ry(0)}
    el.addEventListener('pointermove',mv);el.addEventListener('pointerleave',lv)
    return()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerleave',lv);gsap.killTweensOf(el)}},[])
  return <div ref={r} className={className}>{children}</div>}
