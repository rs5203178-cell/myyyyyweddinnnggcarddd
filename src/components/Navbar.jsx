const L=[['couple','Couple'],['wedding','Wedding'],['walima','Walima']]
export default function Navbar(){return <nav aria-label="Sections" className="fixed top-0 inset-x-0 z-40 flex justify-center gap-1 pt-[env(safe-area-inset-top)] text-[.65rem] tracking-[.25em] uppercase mix-blend-normal">
  {L.map(([id,l])=><a key={id} href={'#'+id} className="min-h-[44px] min-w-[44px] grid place-items-center px-3 text-gold-soft drop-shadow">{l}</a>)}</nav>}
