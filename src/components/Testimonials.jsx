import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Testimonials = () => {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  const testimonials = [
    {
      quote: "Notfin Studios transformed our brand story into something truly compelling. Their creative vision and attention to detail exceeded all expectations.",
      author: "Sarah Chen",
      role: "Marketing Director",
      company: "TechFlow Inc."
    },
    {
      quote: "Working with Notfin was a game-changer for our social media presence. They understand how to create content that truly resonates with audiences.",
      author: "Marcus Rodriguez",
      role: "Founder",
      company: "GreenLeaf Co."
    },
    {
      quote: "The team at Notfin Studios doesn't just create content—they create experiences. Our campaign performance has never been better.",
      author: "Emily Thompson",
      role: "Brand Manager",
      company: "Urban Collective"
    },
    {
      quote: "Professional, creative, and results-driven. Notfin Studios helped us tell our story in a way that connected with our customers on a deeper level.",
      author: "David Park",
      role: "CEO",
      company: "InnovateNow"
    }
  ]

  useEffect(() => {
    const cards = cardsRef.current

    gsap.fromTo(cards,
      {
        opacity: 0,
        y: 50,
        rotationY: 15
      },
      {
        opacity: 1,
        y: 0,
        rotationY: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    )
  }, [])

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-stone-100 scroll-reveal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Client <span className="gradient-text">Feedback</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients say about 
            working with Notfin Studios.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 hover-lift"
            >
              <div className="mb-6">
                <span className="text-6xl text-orange-600 leading-none">"</span>
              </div>
              
              <blockquote className="text-lg text-gray-700 leading-relaxed mb-8 italic">
                {testimonial.quote}
              </blockquote>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-stone-200 rounded-full flex items-center justify-center mr-4">
                  <span className="text-orange-600 font-bold text-lg">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {testimonial.author}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials