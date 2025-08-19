import { motion } from "framer-motion";

const BrandScroll = () => {
  const brandImages = [
    "/images/my-brands/adsto.jpg",
    "/images/my-brands/cathect.jpg",
    "/images/my-brands/footloose-films.jpg",
    "/images/my-brands/irani-movie-tone.jpg",
    "/images/my-brands/notfunny.jpg",
    "/images/my-brands/scaler-school-of-business.png",
    "/images/my-brands/yellow-elephant.jpg",
    "/images/my-brands/yousta.jpg",
    "/images/my-brands/yxyzz.png",
  ];

  return (
    <section className="py-20 bg-stone-100 overflow-hidden scroll-reveal">
      <div className="mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Trusted by Amazing Brands
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto px-6">
          We've had the privilege of working with forward-thinking companies
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex w-max space-x-16"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 15,
            ease: "linear",
          }}
        >
          {/* Duplicate array twice for seamless loop */}
          {[...brandImages, ...brandImages].map((src, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-8 py-5 bg-white rounded-lg shadow-sm border border-gray-100  text-center hover:shadow-md transition-shadow duration-300"
            >
              <img
                src={src}
                alt={`Brand ${index}`}
                className="object-contain mx-auto max-h-[60px]"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BrandScroll;
