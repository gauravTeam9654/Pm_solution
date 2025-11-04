import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const TechTrendsSection = () => {
  const [activeTrend, setActiveTrend] = useState("Mixed Reality");

  const trends = [
    {
      title: "Mixed Reality",
      description:
        "Create immersive AR/VR experiences for gaming, education, training, and more, tailored to your specific needs.",
      features: [
        "Augmented Reality Apps",
        "Virtual Reality Simulations",
        "Mixed Reality Experiences",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748862598/mixedrealitything_esiuom.avif",
      link: "/mixed-reality-tech",
    },
    {
      title: "Artificial Intelligence",
      description:
        "Transform your business with AI-driven solutions, from intelligent chatbots to advanced automation and predictive analytics.",
      features: [
        "AI Strategy Consulting",
        "Machine Learning Models",
        "Generative AI Solutions",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750828712/aiimage_zw2ddi.avif",
      link: "/artificial-intelligence-technology",
    },
    {
      title: "Blockchain",
      description:
        "Build secure, transparent, and decentralized applications for finance, supply chain, and beyond using cutting-edge blockchain technology.",
      features: [
        "Smart Contract Development",
        "Cryptocurrency Integration",
        "Distributed Ledger Systems",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750828711/blockchainimage_kwdlq1.avif",
      link: "/blockchain-development-services",
    },
    {
      title: "Computer Vision",
      description:
        "Leverage advanced image and video analysis for applications in healthcare, retail, security, and more.",
      features: ["Object Detection", "Facial Recognition", "Video Analytics"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748862598/computervision_elcln6.avif",
      link: "/chatbot-development-services",
    },
    {
      title: "Internet of Things",
      description:
        "Connect devices and systems for smart automation, real-time monitoring, and data-driven decision-making with IoT solutions.",
      features: [
        "IoT Device Integration",
        "Real-Time Analytics",
        "Smart Automation Systems",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750828711/iotimage_gprshu.avif",
      link: "/internet-of-things",
    },
  ];

  const currentTrend = trends.find((trend) => trend.title === activeTrend);

  return (
    <section className="w-full bg-main">
      {/* Content and Image - Responsive Layout */}
      <div className="flex flex-col lg:flex-row">
        {/* Left Image - Desktop Only */}
        <div className="hidden lg:block w-full lg:w-[50%] relative max-h-[800px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrend.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative lg:h-full"
            >
              <Link href={currentTrend.link} className="block relative h-full">
                <Image
                  src={currentTrend.imageUrl}
                  alt={`${currentTrend.title} - Advanced technology solutions`}
                  fill
                  className="object-contain hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  sizes="(max-width: 768px) 80vw, (max-width: 1024px) 40vw, 30vw"
                  quality={85}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--background)]/10 dark:to-[var(--background)]/30 hover:bg-black/10 transition-colors duration-300"></div>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-[65%] bg-main px-4 md:px-8 lg:px-12 py-8 lg:py-16 flex flex-col justify-center">
          {/* Heading and Subheading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 lg:mb-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-body mb-4">
              Cutting-Edge Tech Trends
            </h2>
            <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto font-semibold">
              Empowering businesses across industries with innovative,
              future-ready technology solutions.
            </p>
          </motion.div>

          {/* Tabs - Horizontal Scroll on Mobile */}
          <div className="mb-6 lg:mb-8">
            <div className="flex lg:flex-wrap lg:justify-center gap-2 md:gap-4 overflow-x-auto scrollbar-hide pb-2 lg:pb-0">
              <div className="flex gap-2 md:gap-4 lg:flex-wrap lg:justify-center min-w-max lg:min-w-0">
                {trends.map((trend) => (
                  <motion.button
                    key={trend.title}
                    onClick={() => setActiveTrend(trend.title)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center px-4 py-2 rounded-full font-medium text-sm md:text-base transition-all duration-300 whitespace-nowrap ${
                      activeTrend === trend.title
                        ? "bg-accent text-white shadow-lg"
                        : "bg-subtle text-gray-700 hover:bg-secondary-light hover:text-secondary-dark"
                    }`}
                    aria-pressed={activeTrend === trend.title}
                  >
                    {trend.title}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Image - Below Tabs */}
          <div className="lg:hidden w-full relative h-64 md:h-80 mb-6 rounded-lg overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrend.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative h-full"
              >
                <Link
                  href={currentTrend.link}
                  className="block relative h-full"
                >
                  <Image
                    src={currentTrend.imageUrl}
                    alt={`${currentTrend.title} - Advanced technology solutions`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300 rounded-lg"
                    loading="lazy"
                    sizes="(max-width: 768px) 95vw, (max-width: 1024px) 90vw, 50vw"
                    quality={85}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent hover:from-black/30 transition-colors duration-300 rounded-lg"></div>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrend.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Link href={currentTrend.link}>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-body mb-4 hover:text-accent transition-colors duration-300 cursor-pointer">
                  {currentTrend.title}
                </h3>
              </Link>
              <p className="text-muted text-base md:text-lg lg:text-xl mb-6 font-medium">
                {currentTrend.description}
              </p>
              <ul className="mb-8 space-y-4">
                {currentTrend.features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center text-muted text-base md:text-lg font-medium"
                  >
                    <span className="w-3 h-3 mr-4 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                    </span>
                    {feature}
                  </motion.li>
                ))}
              </ul>
              <Link
                href={currentTrend.link}
                className="inline-flex items-center text-accent font-semibold text-base md:text-lg hover:text-accent/80 transition-colors underline underline-offset-4 decoration-2 hover:decoration-accent/60"
              >
                Discover More <span className="ml-2">→</span>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default TechTrendsSection;
