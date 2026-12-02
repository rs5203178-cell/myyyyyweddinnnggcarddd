import {Music} from 'lucide-react'
import {useMusic,music} from '../hooks/useMusic'
export default function MusicPlayer(){
  const s=useMusic()
  return <div className="music" data-playing={s.playing}>
    <button className="music-btn" onClick={()=>music.toggle()} aria-label={s.playing?'Pause nasheed':'Play nasheed'} aria-pressed={!!s.playing}>
      <Music size={20} strokeWidth={2.2}/></button>
  </div>
}
