import {wedding as w} from '../config/wedding'
import Tilt from './Tilt'
import {useReveal} from '../hooks/hooks'
export default function InvitationSection(){const r=useReveal()
  return <section ref={r} className="sec bg-ivory text-emerald-950 text-center"><div className="pattern !opacity-[.12]"/>
    <div data-flip className="relative mx-auto max-w-2xl"><Tilt className="frame bg-ivory p-[clamp(1.5rem,6vw,4rem)] shadow-[0_50px_90px_-25px_rgba(0,0,0,.65)]">
      <p data-r className="eyebrow !text-emerald-800 mb-6">Bismillah ir-Rahman ir-Rahim</p>
      {w.invitation.map((t,i)=><p key={i} data-r className="font-serif text-[clamp(1.15rem,3.6vw,1.6rem)] leading-relaxed mb-6">{t}</p>)}
      <div data-r className="mx-auto my-8 h-px w-20 bg-emerald-800/40"/>
      <p data-r className="eyebrow !text-emerald-800 mb-2">Groom&rsquo;s Father</p><p data-r className="h1 text-[clamp(1.4rem,4.5vw,2rem)]">{w.groomFather}</p>
      <p data-r className="font-serif italic text-2xl my-4 text-emerald-800">and</p>
      <p data-r className="eyebrow !text-emerald-800 mb-2">Bride&rsquo;s Father</p><p data-r className="h1 text-[clamp(1.4rem,4.5vw,2rem)]">{w.brideFather}</p></Tilt></div></section>}
