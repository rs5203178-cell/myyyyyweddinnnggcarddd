import {useState} from 'react'
import {Check} from 'lucide-react'
import {wedding as w} from '../config/wedding'
import {useReveal} from '../hooks/hooks'
const F=({l,err,children})=><label className="block text-left"><span className="eyebrow !text-[.65rem]">{l}</span>{children}{err&&<span role="alert" className="mt-1 block text-xs text-red-300">{err}</span>}</label>
const inp="mt-2 w-full min-h-[48px] bg-transparent border border-gold/40 px-4 text-base text-ivory outline-none focus:border-gold"
export default function RSVP(){const r=useReveal();const[f,setF]=useState({name:'',phone:'',attend:'yes',guests:1,event:'Both'}),[e,setE]=useState({}),[s,setS]=useState(null)
  const set=k=>x=>setF({...f,[k]:x.target.value})
  const msg=`RSVP — ${f.name}\nPhone: ${f.phone}\nAttending: ${f.attend==='yes'?'Yes':'No'}${f.attend==='yes'?`\nGuests: ${f.guests}\nEvent: ${f.event}`:''}`
  const submit=async x=>{x.preventDefault();const er={};if(f.name.trim().length<2)er.name='Please enter your name';if(!/^\+?[0-9\s-]{10,15}$/.test(f.phone.trim()))er.phone='Enter a valid phone number'
    const g=+f.guests;if(f.attend==='yes'&&(!(g>=1)||g>w.rsvp.maxGuests))er.guests=`Between 1 and ${w.rsvp.maxGuests}`;setE(er);if(Object.keys(er).length)return
    if(w.rsvp.endpoint){try{const res=await fetch(w.rsvp.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(f)});if(!res.ok)throw 0;setS('sent')}catch{setE({form:'Could not send. Please try again.'})}}else setS('local')}
  const wa=`https://wa.me/${w.rsvp.whatsappNumber}?text=${encodeURIComponent(msg)}`
  return <section ref={r} className="sec bg-emerald-900"><div className="pattern"/><div className="relative mx-auto max-w-xl text-center">
    <p data-r className="eyebrow mb-3">Kindly respond</p><h2 data-r className="h1 gold text-[clamp(2rem,8vw,4rem)] mb-10">RSVP</h2>
    {s?<div className="frame p-10 fu"><div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full border border-gold text-gold"><Check/></div>
      <p className="h1 text-3xl mb-3">{s==='sent'?'Thank you':'Almost done'}</p>
      <p className="opacity-80 mb-6">{s==='sent'?'Your response has been sent.':'Your response is not saved online yet. Please send it to the family on WhatsApp:'}</p>
      {s==='local'&&<a className="btn" href={wa} target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>}</div>:
    <form data-r onSubmit={submit} noValidate className="grid gap-5">
      <F l="Guest name" err={e.name}><input className={inp} value={f.name} onChange={set('name')} autoComplete="name"/></F>
      <F l="Phone number" err={e.phone}><input className={inp} type="tel" inputMode="tel" value={f.phone} onChange={set('phone')} autoComplete="tel"/></F>
      <F l="Will you attend?"><select className={inp+' bg-emerald-950'} value={f.attend} onChange={set('attend')}><option value="yes">Yes, with pleasure</option><option value="no">Regretfully, no</option></select></F>
      {f.attend==='yes'&&<><F l="Number of guests" err={e.guests}><input className={inp} type="number" min="1" max={w.rsvp.maxGuests} inputMode="numeric" value={f.guests} onChange={set('guests')}/></F>
      <F l="Event"><select className={inp+' bg-emerald-950'} value={f.event} onChange={set('event')}><option>Wedding</option><option>Walima</option><option>Both</option></select></F></>}
      {e.form&&<p role="alert" className="text-red-300 text-sm">{e.form}</p>}<button className="btn mx-auto mt-2" type="submit">Confirm</button></form>}</div></section>}
