"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const TechStacks = () => {
  const techStacks = [
    {
      name: "PHP",
      icon: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749205741/phptech_sizkna.webp",
    },
    {
      name: "JavaScript",
      icon: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749205742/jstech_wm0e98.webp",
    },
    {
      name: "Node.js",
      icon: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749205741/nodetech_jf1jx6.webp",
    },
    {
      name: "Java",
      icon: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749205742/javatech_vnfniq.webp",
    },
    {
      name: "Golang",
      icon: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749205742/golang_jrhwri.webp",
    },
    {
      name: "Ruby",
      icon: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749205741/ruby_tfceka.webp",
    },
    {
      name: "Laravel",
      icon: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749205742/Laravel_kvuamb.webp",
    },
    {
      name: "React",
      icon: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749205741/react_dkuh2g.webp",
    },
    {
      name: "Vue.Js",
      icon: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749205741/vue_c1uanp.webp",
    },
  ];

  const duplicatedTechStacks = [...techStacks, ...techStacks];

  return (
    <div
      className="relative overflow-hidden px-4 py-6 md:px-8 md:py-12 lg:px-8 lg:py-16"
      style={{
        backgroundImage: "url('/techbackround.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <motion.h2
            className="text-3xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Tech Stacks We Have
          </motion.h2>

          <motion.p
            className="text-lg text-gray-300 max-w-3xl mx-auto font-semibold"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            We work across the latest tech stacks and platforms to build what
            you need – faster. From frontend frameworks to backend
            architectures, cloud, DevOps, and AI.
          </motion.p>
        </div>

        <div className="relative overflow-hidden py-6">
          <div className="flex w-max animate-scroll">
            {duplicatedTechStacks.map((tech, index) => (
              <motion.div
                key={`${tech.name}-${index}`}
                className="flex flex-col items-center mx-4 w-32 h-40 bg-white/10 backdrop-blur-sm rounded-xl p-4"
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(255,255,255,0.2)",
                }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-16 h-16 mb-3 flex items-center justify-center relative">
                  <Image
                    src={tech.icon}
                    alt={tech.name}
                    width={64}
                    height={64}
                    className="max-w-full max-h-full object-contain"
                    quality={80}
                    priority={index < 9}
                    unoptimized={tech.icon.includes("cloudinary")}
                  />
                </div>
                <span className="text-white font-medium text-center">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Gradient edges */}
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent z-10"></div>
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent z-10"></div>
        </div>

        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link href="/technologies" passHref>
            <button className="px-8 py-3 bg-accent cursor-pointer rounded-lg text-white font-medium transition-colors duration-300 flex items-center">
              Explore all Technologies
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </Link>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }

        @media (max-width: 768px) {
          .animate-scroll {
            animation-duration: 20s;
          }
        }
      `}</style>
    </div>
  );
};

export default TechStacks;
