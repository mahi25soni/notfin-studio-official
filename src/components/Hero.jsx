import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import heroImg from '../assets/hero.png'
const Hero = () => {
  const heroRef = useRef(null)
  const quoteRef = useRef(null)
  const authorRef = useRef(null)
  const scrollIndicatorRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    
    tl.fromTo(quoteRef.current.children, 
      { 
        opacity: 0, 
        y: 50 
      },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        ease: "power2.out"
      }
    )
    .fromTo(authorRef.current, 
      { 
        opacity: 0, 
        y: 30 
      },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.3"
    )
    .fromTo(scrollIndicatorRef.current,
      {
        opacity: 0,
        y: 20
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.2"
    )

    gsap.to(scrollIndicatorRef.current, {
      y: 10,
      duration: 2,
      yoyo: true,
      repeat: -1,
      ease: "power2.inOut"
    })

  }, [])

  return (
    <section 
      ref={heroRef}
      id="home"
      className="min-h-screen bg-stone-100 flex flex-col justify-center items-center px-6 relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <blockquote ref={quoteRef} className="space-y-4 mb-8">
          <p className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight drop-shadow-lg">
            <span className="block">We help brands speak</span>
            <span className="block gradient-text">in stories,</span>
            <span className="block">not just scripts.</span>
          </p>
        </blockquote>
        
        <div ref={authorRef} className="text-lg md:text-xl text-white/90 font-medium drop-shadow">
          — Notfin Studios
        </div>
      </div>

      <div 
        ref={scrollIndicatorRef}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={() => document.getElementById('showreel').scrollIntoView({ behavior: 'smooth' })}
      >
        <div className="flex flex-col items-center">
          <div className="w-6 h-10 border-2 border-white/80 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/80 rounded-full mt-2 animate-bounce"></div>
          </div>
          <p className="text-white/80 text-sm mt-2 font-medium">Scroll</p>
        </div>
      </div>
    </section>
  )
}

export default Hero