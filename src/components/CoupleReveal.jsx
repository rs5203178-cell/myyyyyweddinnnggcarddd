import {wedding as w} from '../config/wedding'
import Ornament3D from './Ornament3D'
import Particles from './Particles'
import ParticleText from './ParticleText'
import {useReveal} from '../hooks/hooks'
export default function CoupleReveal(){const r=useReveal()
  return <section id="couple" ref={r} className="sec text-center bg-emerald-950 min-h-[90svh] flex flex-col items-center justify-center"><div className="pattern"/><Particles/>
    <img data-par="-18" src={w.video.stage} alt="" loading="lazy" className="absolute inset-0 h-[120%] w-full object-cover opacity-20"/>
    <div className="relative"><div data-r><Ornament3D/></div>
    <p data-r className="eyebrow mb-8">Together with their families</p>
    <div data-r><ParticleText label={`${w.groom} and ${w.bride}`} lines={[{t:w.groom.toUpperCase()},{t:'&',scale:.45,italic:true},{t:w.bride.toUpperCase()}]}/></div>
    <div data-r className="mx-auto my-10 h-px w-24 bg-gold"/><p data-r className="eyebrow">7 January 2027</p></div></section>}
