import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
// import Showreel from './components/Showreel'
import BrandScroll from "./components/BrandScroll";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import OurWork from "./components/OurWork";
import Testimonials from "./components/Testimonials";
import FlexLine from "./components/FlexLine";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SmoothScroll from "./utils/SmoothScroll";

function App() {
  useEffect(() => {
    const initializeScrollAnimations = () => {
      const observerOptions = {
        root: null,
        rootMargin: "0px 0px -100px 0px",
        threshold: 0.1,
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      }, observerOptions);

      const animateElements = document.querySelectorAll(".scroll-reveal");
      animateElements.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    };

    const cleanup = initializeScrollAnimations();
    return cleanup;
  }, []);

  return (
    <div className="min-h-screen">
      <SmoothScroll />
      <Navbar />
      <Hero />
      {/* <Showreel /> */}
      <BrandScroll />
      <AboutUs />
      <Services />
      <OurWork />
      <Testimonials />
      <FlexLine />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
