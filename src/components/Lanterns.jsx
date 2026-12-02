import {useMemo} from 'react'
import {isMobile} from '../hooks/hooks'
// Few slow glowing lanterns, GPU-only (transform + opacity). 4 on phones, 7 on desktop.
export default function Lanterns(){
  const L=useMemo(()=>{const m=isMobile(),c=m?4:7;return Array.from({length:c},(_,i)=>({l:(i+.5)/c*100+(Math.random()*8-4),w:(m?16:20)+Math.random()*(m?10:16),d:-Math.random()*24,t:20+Math.random()*14,dx:(Math.random()*60-30)}))},[])
  return <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">{L.map((x,i)=>
    <div key={i} className="lantern" style={{left:x.l+'%','--w':x.w+'px','--dx':x.dx+'px',animationDelay:x.d+'s',animationDuration:x.t+'s'}}><i/></div>)}</div>}
