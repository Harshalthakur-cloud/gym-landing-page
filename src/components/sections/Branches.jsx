import {useState} from 'react'
import {Phone,MapPin,MessageCircle} from 'lucide-react'
import {branches} from '../../config/site'
export default function Branches(){
  const [notice,setNotice] = useState('')
  return <section id="branches" className="wrap spaceY">
    <h2>Find your branch<span>.</span></h2>
    <p className="mt-3 mb-10">Fictional locations · Try the buttons without contacting anyone.</p>
    <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/20">
      {branches.map(b=><article key={b.name} className="py-7 md:last:pl-12">
        <h3>{b.name}</h3><p className="my-3">{b.location}</p>{b.hours && <p>{b.hours}</p>}
        <div className="flex flex-wrap gap-5 items-center mt-6">
          <button type="button" className="cta" onClick={()=>setNotice(b.name + ': Call preview only. No call placed.')}><Phone size={18}/>{b.phone}</button>
          <button type="button" className="flex gap-2 items-center py-3" onClick={()=>setNotice(b.name + ': Directions unavailable for this fictional location.')}><MapPin size={18}/>Directions</button>
          <button type="button" className="flex gap-2 items-center py-3" onClick={()=>setNotice(b.name + ': WhatsApp preview only. No message sent.')}><MessageCircle size={18}/>WhatsApp</button>
        </div>
      </article>)}
    </div>
    <p role="status" className="min-h-7 text-sm">{notice}</p>
  </section>
}