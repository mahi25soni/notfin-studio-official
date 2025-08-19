import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const services = [
    {
      icon: "🎬",
      title: "Video Editing",
      description:
        "Transform raw footage into compelling stories with our expert editing, color grading, and post-production services.",
      features: [
        "Color Grading",
        "Motion Graphics",
        "Sound Design",
        "Final Cut Pro & Premiere",
      ],
    },
    {
      icon: "📱",
      title: "Social Media Management",
      description:
        "Build your online presence with strategic content planning, community management, and engagement optimization.",
      features: [
        "Content Strategy",
        "Community Management",
        "Analytics & Insights",
        "Platform Optimization",
      ],
    },
    {
      icon: "🎯",
      title: "Advertising",
      description:
        "Create impactful ad campaigns that drive results across digital platforms and traditional media.",
      features: [
        "Campaign Strategy",
        "Creative Direction",
        "Performance Tracking",
        "Multi-Platform Campaigns",
      ],
    },
  ];

  useEffect(() => {
    const cards = cardsRef.current;

    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 80,
        scale: 0.9,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-20 lg:py-32 bg-stone-100 scroll-reveal"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Core <span className="gradient-text">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive creative solutions to help your brand tell
            its story, engage audiences, and achieve measurable results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover-lift group cursor-pointer"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* <div className="mt-8">
                <button className="text-orange-600 font-semibold group-hover:text-orange-600 transition-colors duration-300">
                  Learn More →
                </button>
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
