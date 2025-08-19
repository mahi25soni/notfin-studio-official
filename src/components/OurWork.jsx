import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const OurWork = () => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: "Jackie Shroff x Ugaoo",
      category: "Brands BTS",
      image: "/images/our-work-thumbnails/1.png",
      mediaUrl: "https://www.instagram.com/p/DNR4-LnSjJt/",
    },
    {
      id: 2,
      title: "The alter Ego",
      category: "Shortfilm",
      image: "/images/our-work-thumbnails/2.png",
      mediaUrl: "https://www.instagram.com/reel/DKH1n1fstk4/",
    },
    {
      id: 3,
      title: "WTF Page",
      category: "Building IP pages",
      image: "/images/our-work-thumbnails/3.png",
      mediaUrl: "https://www.instagram.com/reel/DLANAOgNDkt/",
    },
    {
      id: 4,
      title: "Yousta",
      category: "Brand Campaign - Post Production",
      image: "/images/our-work-thumbnails/4.png",
      mediaUrl: "https://www.instagram.com/reel/C_5ncnBI_nf/",
    },
    {
      id: 5,
      title: "Sugar Pop",
      category: "TVC BTS Campaign",
      image: "/images/our-work-thumbnails/5.png",
      mediaUrl: "https://www.instagram.com/p/DB8jqX6pOah/",
    },
    {
      id: 6,
      title: "NotFunny",
      category: "Brand’s Production Partner",
      image: "/images/our-work-thumbnails/6.png",
      mediaUrl: "https://www.instagram.com/reel/DFna3J7zckP/",
    },
  ];

  useEffect(() => {
    const gridItems = gridRef.current.children;

    gsap.fromTo(
      gridItems,
      {
        opacity: 0,
        y: 60,
        scale: 0.9,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  const handleItemClick = (project) => {
    window.open(project.mediaUrl, "_blank");
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="py-20 lg:py-32 bg-white scroll-reveal"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="gradient-text">Work</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of creative projects that have helped brands
            connect with their audiences and achieve remarkable results.
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer"
              onMouseEnter={() => setHoveredItem(project.id)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => handleItemClick(project)}
            >
              <div className="absolute inset-0 bg-stone-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                <div
                  className="w-full h-full flex items-center justify-center text-gray-500 text-6xl"
                  style={{ display: "none" }}
                >
                  🎬
                </div>
              </div>

              <div
                className={`
                absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent
                transition-opacity duration-500
                ${
                  hoveredItem === project.id
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }
              `}
              >
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-orange-300 text-sm font-medium mb-2">
                      {project.category}
                    </p>
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    {/* <p className="text-white/90 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {project.description}
                    </p> */}
                  </div>
                </div>
              </div>

              <div className="absolute top-4 right-4">
                <div
                  className={`
                  w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center
                  transform scale-0 group-hover:scale-100 transition-transform duration-300
                `}
                >
                  <span className="text-white text-xl">▶</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="text-center mt-16">
          <button className="bg-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 transition-colors duration-300 hover-lift">
            View All Projects
          </button>
        </div> */}
      </div>
    </section>
  );
};

export default OurWork;
