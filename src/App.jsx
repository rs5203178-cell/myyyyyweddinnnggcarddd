import {lazy,Suspense,useEffect} from 'react'
import Lenis from 'lenis'
import {gsap,ScrollTrigger,isMobile,reduced} from './hooks/hooks'
import CinematicIntro from './components/CinematicIntro'
import Navbar from './components/Navbar'
import CoupleReveal from './components/CoupleReveal'
import InvitationSection from './components/InvitationSection'
import Countdown from './components/Countdown'
import WeddingSection from './components/WeddingSection'
import WeddingTimeline from './components/WeddingTimeline'
import WalimaSection from './components/WalimaSection'
import NanaJi from './components/NanaJi'
import FinalBlessings from './components/FinalBlessings'
import Footer from './components/Footer'
import GoldCursor from './components/GoldCursor'
import MusicPlayer from './components/MusicPlayer'
const RSVP=lazy(()=>import('./components/RSVP'))
export default function App(){
  useEffect(()=>{if(isMobile()||reduced())return // native scrolling on touch devices
    const l=new Lenis({lerp:.1});const tick=t=>l.raf(t*1000);l.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0)
    return()=>{gsap.ticker.remove(tick);l.destroy()}},[])
  return <main><Navbar/><CinematicIntro/><CoupleReveal/><InvitationSection/><Countdown/><WeddingSection/><WeddingTimeline/><WalimaSection/>
    <Suspense fallback={<div className="min-h-[60svh] bg-emerald-950"/>}><RSVP/></Suspense><NanaJi/><FinalBlessings/><Footer/><MusicPlayer/><GoldCursor/></main>}
