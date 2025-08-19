import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const AboutUs = () => {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const textElements = textRef.current.children
    const image = imageRef.current

    gsap.fromTo(textElements,
      {
        opacity: 0,
        y: 50
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    )

    gsap.fromTo(image,
      {
        opacity: 0,
        scale: 0.9
      },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    )

  }, [])

  return (
    <section 
      ref={sectionRef}
      id="about"
      className="py-20 lg:py-32 bg-white scroll-reveal"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div ref={textRef} className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Who we are, <span className="gradient-text">what we do</span>
              </h2>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed">
                At Notfin Studios, we believe every brand has a story worth telling. 
                Our creative team specializes in transforming ideas into compelling visual narratives 
                that resonate with audiences and drive meaningful engagement.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                From concept to execution, we craft content that doesn't just look good—it performs. 
                Whether it's video editing that captivates, social media management that converts, 
                or advertising that inspires action, we're here to elevate your brand's voice.
              </p>
            </div>

            <div className="pt-4">
              <button className="bg-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 transition-colors duration-300 hover-lift">
                Learn Our Process
              </button>
            </div>
          </div>

          <div ref={imageRef} className="relative">
            <div className="bg-stone-200 rounded-2xl aspect-square overflow-hidden">
              <img 
                src="/behind-the-scenes.jpg" 
                alt="Behind the scenes at Notfin Studios"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'flex'
                }}
              />
              <div className="w-full h-full flex items-center justify-center text-gray-500" style={{display: 'none'}}>
                <div className="text-center">
                  <div className="text-6xl mb-4">📸</div>
                  <p>Behind the scenes</p>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-orange-600 text-white p-6 rounded-2xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold">100+</div>
                <div className="text-sm">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs