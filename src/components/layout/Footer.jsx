import {ArrowUp} from 'lucide-react'
import {Brand,Join} from '../ui/Shared'
import {branches,navigation,gym} from '../../config/site'
export default function Footer(){
  return <footer className="band"><div className="wrap pt-16 pb-8">
    <div className="flex flex-wrap justify-between items-center gap-6"><h2>Ready to get started?</h2><Join/></div>
    <div className="flex flex-wrap gap-10 justify-between border-y border-white/20 my-10 py-10">
      <div><Brand/><p className="mt-4">A fitness concept for {gym.city}.</p></div>
      <div>{navigation.map(n=><a className="block py-2" key={n} href={'#'+n.toLowerCase()}>{n}</a>)}</div>
      <div>{branches.map(b=><p key={b.name}>{b.location}</p>)}</div>
    </div>
    <div className="flex flex-wrap gap-4 justify-between text-sm"><p>© {new Date().getFullYear()} {gym.name} · Fictional gym. Unofficial portfolio concept.</p><a className="flex gap-2" href="#home">Back to top <ArrowUp size={18}/></a></div>
  </div></footer>
}