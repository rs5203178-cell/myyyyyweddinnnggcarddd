import {useMemo} from 'react'
import {isMobile} from '../hooks/hooks'
// Few, tiny, GPU-only gold dust motes (8 on phones, 18 on desktop)
export default function Particles(){const p=useMemo(()=>Array.from({length:isMobile()?8:18},()=>({l:Math.random()*100,s:2+Math.random()*3,d:Math.random()*10,t:9+Math.random()*9})),[])
  return <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">{p.map((x,i)=><i key={i} className="mote" style={{left:x.l+'%',width:x.s,height:x.s,animationDelay:-x.d+'s',animationDuration:x.t+'s'}}/>)}</div>}
