import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const IndustryShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const industries = [
    {
      id: 0,
      title: "Healthcare",
      subtitle:
        "Cutting-edge software for healthcare, improving patient care and processes.",
      cta: "Learn more",
      backgroundImage:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749207136/hearwithgirls_l69ukq.avif",
      path: "/healthcare-services",
    },
    {
      id: 1,
      title: "Education",
      subtitle:
        "Innovative solutions for enhanced learning and educational management.",
      cta: "Explore solutions",
      backgroundImage:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750918781/elarnig_qxnkvh.avif",
      path: "/education-services",
    },
    {
      id: 2,
      title: "Banking & Finance",
      subtitle:
        "Secure and efficient financial technology solutions for modern banking.",
      cta: "Discover more",
      backgroundImage:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749207137/fintechindursty_cexq8f.avif",
      path: "/finance-services",
    },
    {
      id: 3,
      title: "Logistics & Transport",
      subtitle:
        "Smart logistics solutions for efficient supply chain management.",
      cta: "View services",
      backgroundImage:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749207136/logisticstransport_lpc3co.avif",
      path: "/supply-chain-services",
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % industries.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + industries.length) % industries.length
    );
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={industries[activeIndex].backgroundImage}
          alt={industries[activeIndex].title}
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          quality={85}
          priority={activeIndex === 0}
          className="transition-all duration-500 ease-in-out"
        />

        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="absolute top-4 left-4 md:top-6 md:left-6 lg:top-8 lg:left-8 z-20">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
          INDUSTRY
        </h1>
      </div>

      <div className="hidden md:flex relative z-10 h-full">
        {industries.map((industry, index) => (
          <motion.div
            key={industry.id}
            className={`flex-1 relative cursor-pointer transition-all duration-500 ${
              activeIndex === index ? "flex-[2]" : "flex-1"
            }`}
            onHoverStart={() => setActiveIndex(index)}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="h-full flex flex-col justify-end p-4 lg:p-8 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <motion.div
                className="relative z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: activeIndex === index ? 1 : 0.7,
                  y: activeIndex === index ? 0 : 10,
                }}
                transition={{
                  duration: 0.4,
                  delay: activeIndex === index ? 0.2 : 0,
                }}
              >
                <motion.h2
                  className="text-xl lg:text-3xl font-bold text-white mb-2 lg:mb-4"
                  animate={{
                    fontSize: activeIndex === index ? "1.5rem" : "1.25rem",
                  }}
                  transition={{ duration: 0.3 }}
                  style={{
                    fontSize:
                      activeIndex === index
                        ? "clamp(1.5rem, 4vw, 2rem)"
                        : "clamp(1.25rem, 3vw, 1.5rem)",
                  }}
                >
                  {industry.title}
                </motion.h2>

                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <p className="text-gray-200 mb-4 lg:mb-6 text-sm lg:text-lg leading-relaxed max-w-md">
                        {industry.subtitle}
                      </p>

                      <Link href={industry.path}>
                        <motion.button
                          className="inline-flex items-center text-orange-400 font-semibold hover:text-orange-300 transition-colors group text-sm lg:text-base"
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          {industry.cta}
                          <motion.svg
                            className="w-4 h-4 lg:w-5 lg:h-5 ml-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            animate={{ x: activeIndex === index ? 5 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                          </motion.svg>
                        </motion.button>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {index < industries.length - 1 && (
              <div className="absolute right-0 top-0 h-full w-px bg-white/20" />
            )}
          </motion.div>
        ))}
      </div>

      <div className="md:hidden relative z-10 h-full flex flex-col justify-end">
        <div className="p-6 pb-20">
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              {industries[activeIndex].title}
            </h2>

            <p className="text-gray-200 mb-6 text-lg leading-relaxed">
              {industries[activeIndex].subtitle}
            </p>

            <Link href={industries[activeIndex].path}>
              <button className="inline-flex items-center text-orange-400 font-semibold hover:text-orange-300 transition-colors group">
                {industries[activeIndex].cta}
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {industries.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeIndex === index ? "bg-orange-400 w-6" : "bg-white/40"
              }`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>

      <div
        className="md:hidden absolute inset-0 z-30"
        onTouchStart={(e) => {
          const touchStart = e.touches[0].clientX;
          const handleTouchEnd = (endEvent) => {
            const touchEnd = endEvent.changedTouches[0].clientX;
            const diff = touchStart - touchEnd;

            if (Math.abs(diff) > 50) {
              // Minimum swipe distance
              if (diff > 0) {
                nextSlide();
              } else {
                prevSlide();
              }
            }

            document.removeEventListener("touchend", handleTouchEnd);
          };

          document.addEventListener("touchend", handleTouchEnd);
        }}
      />
    </div>
  );
};

export default IndustryShowcase;
