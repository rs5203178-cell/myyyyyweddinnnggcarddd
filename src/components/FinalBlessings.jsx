import {Share2} from 'lucide-react'
import {wedding as w} from '../config/wedding'
import Ornament3D from './Ornament3D'
import Particles from './Particles'
import {useReveal} from '../hooks/hooks'
export default function FinalBlessings(){const r=useReveal()
  const share=()=>window.open(`https://wa.me/?text=${encodeURIComponent(w.shareText+'\n'+location.href)}`,'_blank','noopener')
  return <section ref={r} className="sec bg-black text-center min-h-[90svh] flex items-center"><div className="pattern"/><Particles/><div className="relative mx-auto max-w-2xl"><div data-r><Ornament3D/></div>
    {w.blessings.map((t,i)=><p key={i} data-r className={`font-serif ${i?'text-lg opacity-80':'text-[clamp(1.4rem,5vw,2.2rem)]'} mb-6 leading-relaxed`}>{t}</p>)}
    <div data-r className="mx-auto my-10 h-px w-24 bg-gold"/>
    <h2 data-r className="h1 foil text-[clamp(1.8rem,7vw,4rem)]">{w.groom.toUpperCase()} &amp; {w.bride.toUpperCase()}</h2>
    <p data-r className="eyebrow mt-6">7 January 2027 — Wedding</p><p data-r className="eyebrow mt-2 mb-10">8 January 2027 — Walima</p>
    <button data-r className="btn" onClick={share}><Share2 size={16}/>Share Invitation</button></div></section>}
