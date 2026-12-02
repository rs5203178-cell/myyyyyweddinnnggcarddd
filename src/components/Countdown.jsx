import {wedding as w,eventTime} from '../config/wedding'
import Tilt from './Tilt'
import {useCountdown,useReveal} from '../hooks/hooks'
const Box=({n,l})=><div className="flex flex-col items-center min-w-0"><span key={n} className="cd h1 gold text-[clamp(2rem,9vw,4.2rem)] fu !animation-duration-300">{String(n).padStart(2,'0')}</span><span className="eyebrow !tracking-[.2em] !text-[.6rem] mt-2">{l}</span></div>
function One({e,label}){const c=useCountdown(eventTime(e))
  return <div data-r><Tilt className="frame bg-emerald-950/70 shadow-[0_35px_70px_-20px_rgba(0,0,0,.7)] p-[clamp(1.2rem,4vw,2.5rem)] text-center"><p className="eyebrow mb-6">{label} · {e.dateLabel} · {e.timeLabel}</p>
    {c.done?<p className="h1 gold text-3xl py-4">Alhamdulillah — the celebration has begun</p>:
    <div className="grid grid-cols-4 gap-2"><Box n={c.days} l="Days"/><Box n={c.hours} l="Hours"/><Box n={c.minutes} l="Mins"/><Box n={c.seconds} l="Secs"/></div>}</Tilt></div>}
export default function Countdown(){const r=useReveal()
  return <section ref={r} className="sec bg-emerald-900"><div className="pattern"/><div className="relative mx-auto max-w-4xl grid gap-10 md:grid-cols-2">
    <One e={w.wedding} label="Wedding"/><One e={w.walima} label="Walima"/></div></section>}
