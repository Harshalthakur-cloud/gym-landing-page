import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Reviews from './components/sections/Reviews'
import {About,Programs,Gallery} from './components/sections/Training'
import Branches from './components/sections/Branches'
import {useEffect} from 'react'

export default function App(){
  useEffect(()=>{
    if(!('IntersectionObserver' in window))return
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('entered')
        observer.unobserve(entry.target)
      }
    }))
    document.querySelectorAll('main section:not(#home)').forEach(el=>observer.observe(el))
    return ()=>observer.disconnect()
  },[])
  return <><Navbar/><main><Hero/><Reviews/><About/><Programs/><Gallery/><Branches/></main><Footer/></>
}