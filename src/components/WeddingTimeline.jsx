import {wedding as w} from '../config/wedding'
import {useReveal} from '../hooks/hooks'
export default function WeddingTimeline(){const r=useReveal();const items=[w.wedding,w.walima]
  return <section ref={r} className="sec bg-ivory text-emerald-950"><div className="pattern !opacity-[.1]"/><div className="relative mx-auto max-w-3xl">
    <p data-r className="eyebrow !text-emerald-800 text-center mb-3">The Celebrations</p><h2 data-r className="h1 text-center text-[clamp(2rem,8vw,4rem)] mb-14">Timeline</h2>
    <div className="tl relative grid gap-14">{items.map((e,i)=><div data-r key={e.title} className={`relative grid grid-cols-[1fr_1fr] gap-6 ${i%2?'':'text-right'}`}>
      <div className={i%2?'col-start-2':''}><p className="eyebrow !text-emerald-800">{e.dateLabel}</p><p className="h1 text-[clamp(1.5rem,5vw,2.2rem)] my-1">{e.title}</p><p className="text-sm">{e.timeLabel} · {e.venue}</p></div>
      <span className="absolute left-1/2 top-2 h-3 w-3 -translate-x-1/2 rotate-45 bg-gold"/></div>)}</div></div></section>}
