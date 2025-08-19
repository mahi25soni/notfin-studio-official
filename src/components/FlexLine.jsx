import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FlexLine = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const words = textRef.current.querySelectorAll(".word");

    gsap.fromTo(
      words,
      {
        opacity: 0,
        scale: 0.8,
        y: 50,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.to(sectionRef.current, {
      scale: 1.05,
      duration: 2,
      yoyo: true,
      repeat: -1,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1,
      },
    });
  }, []);

  const text = "With Notfin, there's no stress – only execution.";
  const words = text.split(" ");

  return (
    <section
      ref={sectionRef}
      className="py-32 lg:py-48 bg-gradient-to-br from-primary to-orange-600 scroll-reveal relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <h2
          ref={textRef}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
        >
          {words.map((word, index) => (
            <span key={index} className="word inline-block mr-4 mb-2">
              {word}
            </span>
          ))}
        </h2>

        <div className="mt-16">
          <button className="bg-white text-orange-600 px-10 py-5 rounded-full font-bold text-lg hover:bg-stone-100 transition-all duration-300 hover-lift shadow-lg">
            <a href="#contact">Start Your Project</a>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FlexLine;
