import {useState,useRef} from 'react'
import {Menu,X} from 'lucide-react'
import {navigation} from '../../config/site'
import {Brand,Join} from '../ui/Shared'
export default function Navbar(){
  const [open,setOpen]=useState(false)
  const toggle=useRef(null)
  return <header onKeyDown={e=>{
    if(e.key==='Escape'){setOpen(false);toggle.current.focus()}
  }} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}
    onClick={e=>{if(e.target.closest('a'))setOpen(false)}}>
    <div className="wrap flex items-center justify-between gap-2">
      <Brand/>
      <button className="md:hidden order-last p-2" ref={toggle} aria-label="Toggle navigation" aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav id="nav" className={open?'open':''}>{navigation.map(n=><a key={n} href={'#'+n.toLowerCase()}>{n}</a>)}</nav>
      <Join short/>
    </div>
  </header>
}