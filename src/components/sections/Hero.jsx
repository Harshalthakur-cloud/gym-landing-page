import {gym} from '../../config/site'
import {useState} from 'react'
import {ArrowDown,Pause,Play,MapPin} from 'lucide-react'
import {Join} from '../ui/Shared'
export default function Hero(){
  const [paused,setPaused]=useState(false)
  return <>
    <section id="home">
      <img className="heroImage" fetchPriority="high" src="/images/0.webp" alt="Athlete gripping a barbell before a deadlift"/>
      <div className="wrap relative">
        <div className="eyebrow flex gap-2 items-center"><MapPin size={16}/> {gym.city}</div>
        <h1>Train strong.<br/>Stay consistent<span>.</span></h1>
        <p>Find your rhythm with strength training, cardio and personal coaching at either of our two studios.</p>
        <div className="flex items-center flex-wrap gap-x-8 gap-y-4"><Join/><a className="inline-flex items-center gap-3 py-3 font-bold" href="#gallery">Explore Gym <ArrowDown size={18}/></a></div>
      </div>
      <small>Unofficial portfolio concept · Illustrative photos</small>
    </section>
    <div className="ticker">
      <div style={{animationPlayState:paused?'paused':'running'}}>
        {Array.from({length:6},(_,i)=><div key={i} aria-hidden={i!==0}>Strength <i>/</i> Cardio <i>/</i> Coaching <i>/</i> Consistency <i>/</i></div>)}
      </div>
      <button aria-label={paused?'Play ticker':'Pause ticker'} onClick={()=>setPaused(!paused)}>{paused?<Play size={18}/>:<Pause size={18}/>}</button>
    </div>
  </>
}