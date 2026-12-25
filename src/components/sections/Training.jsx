import {Photo,Join} from '../ui/Shared'
import {programs,gallery} from '../../config/site'
export function About(){
  return <section className="band"><div className="wrap spaceY grid md:grid-cols-2 items-center gap-10 lg:gap-24">
    <Photo id={1} alt="A row of dumbbells on the gym floor"/>
    <div><h2>More than a gym<span>.</span></h2>
    <p className="my-7">A good routine fits your day. Start with a branch close to home or work, then ask the team about training options that suit your goals.</p>
    <Join/></div>
  </div></section>
}
export function Programs(){
  return <section id="programs" className="wrap spaceY">
    <h2>Training programs<span>.</span></h2>
    <p className="mt-3 mb-9">Explore three sample training programs.</p>
    <div className="grid md:grid-cols-3 gap-7">{programs.map(([name,desc,id])=><article key={name}>
      <Photo id={id} alt={['Barbell curl','Outdoor stair training','Mat-based core exercise'][id-2]}/>
      <h3 className="mt-5 mb-2">{name}</h3><p>{desc}</p>
    </article>)}</div>
  </section>
}
export function Gallery(){
  return <section id="gallery" className="wrap">
    <h2>Gym gallery<span>.</span></h2><p className="mt-3 mb-8">Illustrative photography for this fictional gym.</p>
    <div className="mosaic">{gallery.map(id=><Photo key={id} id={id} alt={['Sunlit weight room','Athlete with a barbell','Deadlift setup','Group mat training'][id-5]}/>)}</div>
  </section>
}