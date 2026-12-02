import {useSyncExternalStore} from 'react'
import {wedding as w} from '../config/wedding'
// One persistent Audio instance outside React: re-renders never restart the nasheed.
let a=null,fade=null,st={playing:false,muted:false,volume:.7,status:'Paused',error:false}
const subs=new Set()
const set=p=>{st={...st,...p};subs.forEach(f=>f())}
const audio=()=>{if(a||typeof Audio==='undefined')return a
  a=new Audio();a.src=w.audio;a.loop=true;a.preload='none';a.volume=0
  a.onerror=()=>set({playing:false,error:true,status:'Audio unavailable'});return a}
const ramp=(to,ms,done)=>{const el=audio();if(!el)return;clearInterval(fade);const from=el.volume,t0=performance.now()
  fade=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);el.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k>=1){clearInterval(fade);done&&done()}},40)}
export const music={
  play(){const el=audio();if(!el||st.playing)return
    el.play().then(()=>{set({playing:true,error:false,status:'Playing'});ramp(st.muted?0:st.volume,1800)}).catch(()=>set({playing:false,error:true,status:'Audio unavailable'}))},
  pause(){const el=audio();if(!el)return;set({playing:false,status:'Paused'});ramp(0,700,()=>el.pause())},
  toggle(){st.playing?music.pause():music.play()},
  setVolume(v){set({volume:v,muted:false});const el=audio();if(el&&st.playing){clearInterval(fade);el.volume=v}},
  toggleMute(){const m=!st.muted;set({muted:m});const el=audio();if(el&&st.playing){clearInterval(fade);el.volume=m?0:st.volume}}
}
export const useMusic=()=>useSyncExternalStore(f=>{subs.add(f);return()=>subs.delete(f)},()=>st,()=>st)
