import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const contactInfoRef = useRef(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", company: "", message: "" });
    setIsSubmitting(false);
  };

  useEffect(() => {
    const formElements = formRef.current.children;
    const contactElements = contactInfoRef.current.children;

    gsap.fromTo(
      contactElements,
      {
        opacity: 0,
        x: -50,
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      formElements,
      {
        opacity: 0,
        x: 50,
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.2,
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
      id="contact"
      className="py-20 lg:py-32 bg-stone-100 scroll-reveal"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Let's Create{" "}
            <span className="gradient-text">Something Amazing</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ready to tell your story? Get in touch with us and let's discuss how
            we can help bring your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div ref={contactInfoRef} className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Get in Touch
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Whether you have a project in mind or just want to explore
                possibilities, we're here to help. Reach out through any of
                these channels.
              </p>
            </div>

            <div className="space-y-6">
              <a
                href="mailto:notfinstudio@gmail.com"
                className="flex items-center space-x-4"
              >
                <img
                  src="/images/extra-logos/email.png"
                  alt="Email"
                  className="w-10 h-10"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">Email</h4>
                  <p className="text-gray-600">notfinstudio@gmail.com</p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/studiosnotfin/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4"
              >
                <img
                  src="/images/extra-logos/instagram.png"
                  alt="Instagram"
                  className="w-10 h-10"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">Instagram</h4>
                  <p className="text-gray-600">@studiosnotfin</p>
                </div>
              </a>

              <a
                href="https://wa.me/917424863841"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4"
              >
                <img
                  src="/images/extra-logos/whatsapp.png"
                  alt="WhatsApp"
                  className="w-10 h-10"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">WhatsApp</h4>
                  <p className="text-gray-600">+91 7424863841</p>
                </div>
              </a>
            </div>

            {/* <div className="pt-8">
              <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {["Instagram", "LinkedIn", "YouTube"].map((platform) => (
                  <button
                    key={platform}
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-orange-600 hover:text-white transition-colors duration-300 shadow-sm hover-lift"
                  >
                    <span className="text-sm font-medium">
                      {platform.charAt(0)}
                    </span>
                  </button>
                ))}
              </div>
            </div> */}
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-gray-900 mb-2"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-colors duration-300"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-900 mb-2"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-colors duration-300"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-semibold text-gray-900 mb-2"
                >
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-colors duration-300"
                  placeholder="Your company name"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-gray-900 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-colors duration-300 resize-vertical"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-orange-600 text-white py-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover-lift"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
