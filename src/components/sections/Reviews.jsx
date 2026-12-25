import {Star,ArrowLeft,ArrowRight} from 'lucide-react'
import {useState} from 'react'
import {branches,reviews} from '../../config/site'
export function ReviewCarousel({items}){
  const [index,setIndex]=useState(0)
  if(!items.length)return null
  const {quote,author}=items[index]
  return <div className="mt-10 text-center">
    <blockquote key={index} aria-live="polite">Sample testimonial: {quote} — {author}</blockquote>
    {items.length>1 && [-1,1].map(d=><button key={d} className="p-3" aria-label={d<0?'Previous review':'Next review'} onClick={()=>setIndex((index+d+items.length)%items.length)}>{d<0?<ArrowLeft/>:<ArrowRight/>}</button>)}
  </div>
}
export default function Reviews(){
  return <section className="wrap py-14">
    <div className="grid gap-8 md:grid-cols-3 items-center">
      <div><h2 className="text-3xl!">Sample ratings</h2><p className="text-sm">Fictional figures for this demo</p></div>
      {branches.map(b=><div key={b.name} className="flex gap-5 items-center">
        <strong className="text-5xl">{b.rating}</strong>
        <div><h3 className="text-xl!">{b.name}</h3><p className="flex gap-2 items-center text-sm"><Star size={15} fill="currentColor"/> {b.rating}/5 · {b.count} reviews</p></div>
      </div>)}
    </div>
    <ReviewCarousel items={reviews}/>
  </section>
}