import {gym} from '../../config/site'
import {ArrowUpRight} from 'lucide-react'
export function Brand(){
  return <a href="#home" className="brand flex items-center gap-2"><img src="/yourgym.svg" width="35" alt=""/>{gym.name}</a>
}
export function Join({short=false}){
  return <a className="cta" href="#branches">{short?'Join Now':'Join '+gym.name} <ArrowUpRight size={19}/></a>
}
export function Photo({id,alt}){
  return <div className="photo"><img loading="lazy" decoding="async" src={'/images/'+id+'.webp'} alt={alt}/></div>
}