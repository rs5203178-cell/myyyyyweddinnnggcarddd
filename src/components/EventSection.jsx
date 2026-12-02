import {MapPin,Clock} from 'lucide-react'
import {wedding as w} from '../config/wedding'
import Tilt from './Tilt'
import Lanterns from './Lanterns'
import {useReveal} from '../hooks/hooks'
export default function EventSection({e,id,dark=true,children}){const r=useReveal()
  return <section id={id} ref={r} className={`sec text-center ${dark?'bg-emerald-950':'bg-black'}`}><div className="pattern"/><Lanterns/>
    <div className="relative mx-auto max-w-3xl">
      <p data-r className="eyebrow mb-6">{w.groom} &amp; {w.bride}</p>
      <h2 data-r data-clip className="h1 foil text-[clamp(2.4rem,10vw,6rem)]">{e.title.toUpperCase()}</h2>
      <p data-r className="h1 mt-8 text-[clamp(1.6rem,6vw,3rem)]">{e.dateLabel.toUpperCase()}</p>
      <p data-r className="mt-3 flex items-center justify-center gap-2 tracking-[.3em] text-gold-soft"><Clock size={16}/>{e.timeLabel}</p>
      <div data-r className="mx-auto my-10 h-px w-24 bg-gold"/>
      <div data-flip><Tilt className="frame mx-auto max-w-lg glass px-6 py-9">
        <p className="h1 text-[clamp(1.6rem,6vw,2.6rem)]">{e.venue.toUpperCase()}</p>
        <p className="mx-auto mt-4 max-w-md text-[clamp(.9rem,3.2vw,1.05rem)] leading-relaxed opacity-80">{e.address}</p></Tilt></div>
      <a data-r href={e.maps} target="_blank" rel="noopener noreferrer" className="btn mt-10"><MapPin size={16}/>Get Directions</a>{children}</div></section>}
