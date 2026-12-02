import {wedding as w} from '../config/wedding'
import ParticlePortrait from './ParticlePortrait'
import Particles from './Particles'
import {useReveal} from '../hooks/hooks'
// Blessings from Nana Ji — gold-dust particle portrait (touch / move over it to scatter the dust)
export default function NanaJi(){const r=useReveal(),n=w.nana
  return <section id="nanaji" ref={r} className="sec bg-emerald-950"><div className="pattern"/><Particles/>
    <div className="relative mx-auto grid w-full max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-14">
      <div data-r><ParticlePortrait src={n.photo} colorSrc={n.photoColor} alt={`${n.name}, ${n.relation}`}/></div>
      <div className="text-center md:text-left">
        <p data-r className="eyebrow mb-4">Blessings from the Elders</p>
        <h2 data-r className="h1 foil text-[clamp(2.2rem,9vw,4.2rem)] uppercase">{n.name}</h2>
        <p data-r className="eyebrow mt-4 !tracking-[.22em] opacity-90">{n.relation}</p>
        <div data-r className="mx-auto my-8 h-px w-24 bg-gold md:mx-0"/>
        <p data-r className="font-serif italic text-[clamp(1.15rem,4.4vw,1.6rem)] leading-relaxed opacity-90">“{n.dua}”</p>
      </div></div></section>}
