"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const videoItem = {
  type: "video",
  src: "https://res.cloudinary.com/dwyqvicfz/video/upload/v1749713549/bannerherovideo_dl3w06.mp4",
  poster: "/image.png",
  alt: "Software Development",
};

const partnerImages = [
  { src: "/partner/micrsoftpartner.svg", alt: "Partner 1 Logo" },
  { src: "/partner/partneraws.svg", alt: "Partner 2 Logo" },
  { src: "/partner/partnerclutch.svg", alt: "Partner 3 Logo" },
];

const specialties = [
  "Software Solutions",
  "App Development",
  "Blockchain Technology",
  "Web Development",
  "Cloud Services",
  "AI Integration",
  "E-commerce Solutions",
];

const HeroSection = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [specialtyIndex, setSpecialtyIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const videoRef = useRef(null);
  const specialtyTimeoutRef = useRef(null);

  const currentSpecialty = specialties[specialtyIndex];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    setVideoLoaded(false);
    setVideoError(false);

    if (videoRef.current) {
      videoRef.current.load();

      const playVideo = () => {
        videoRef.current.play().catch((e) => {
          console.error("Video play error:", e);
          setVideoError(true);
        });
      };

      if (videoRef.current.readyState >= 3) {
        playVideo();
      }
    }
  }, [isMobile]);

  useEffect(() => {
    specialtyTimeoutRef.current = setTimeout(() => {
      setSpecialtyIndex((prev) => (prev + 1) % specialties.length);
    }, 2000);

    return () => {
      if (specialtyTimeoutRef.current) {
        clearTimeout(specialtyTimeoutRef.current);
      }
    };
  }, [specialtyIndex]);

  return (
    <section className="relative w-full min-h-[70svh] md:min-h-[100svh] overflow-hidden pt-16 flex items-center">
      {/* Background */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {isMobile ? (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-800 to-slate-600 opacity-95">
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/80 via-transparent to-slate-700/60"></div>
            <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-slate-800/30 to-slate-900"></div>
          </div>
        ) : (
          <>
            {videoError ? (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                <p className="text-white text-lg">Unable to load video</p>
              </div>
            ) : (
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                // src={videoItem.src}
                src = "/Techy_Hero_Banner_Video_Generation.mp4"
                poster={videoItem.poster}
                muted
                playsInline
                autoPlay
                loop
                aria-label={videoItem.alt}
                onLoadedData={() => setVideoLoaded(true)}
                onError={(e) => {
                  console.error("Video error:", e);
                  setVideoError(true);
                }}
                onCanPlay={() => {
                  if (videoRef.current) {
                    videoRef.current.play().catch((e) => {
                      console.error("Video play error during canplay:", e);
                      setVideoError(true);
                    });
                  }
                }}
              />
            )}
          </>
        )}
      </motion.div>

      {/* Overlay */}
      <div
        className={`absolute inset-0 z-10 ${
          isMobile ? "bg-black/20" : "bg-black/40"
        }`}
      />

      {/* Content */}
      <div className="relative z-20 w-full flex flex-col justify-center px-4 container mx-auto py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto lg:mx-0 w-full"
        >
          <motion.h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight text-center lg:text-start">
            Transforming the world with
            <br />
            <span className="h-[1.2em] inline-block overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={specialtyIndex}
                  className="block font-stretch-75% text-accent"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -50, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {currentSpecialty}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>
          <p className="text-lg sm:text-xl font-semibold text-gray-200 mb-8 md:mb-10 max-w-2xl mx-auto lg:mx-0 text-center lg:text-start">
            To stay ahead in software product engineering services in India, we
            craft custom web and mobile applications. Our expert app developers
            focus on combining user-centric design, innovation, and development
            excellence.
          </p>
        </motion.div>

        {/* Partner logos */}
        {/* <div className="flex flex-wrap gap-4 md:gap-6 items-center justify-center lg:justify-start">
          {partnerImages.map((partner, index) => (
            <div key={index} className="h-12 sm:h-14 md:h-16 w-auto">
              <Image
                src={partner.src}
                alt={partner.alt}
                width={160}
                height={68}
                className="h-full w-auto object-contain"
                loading="lazy"
                quality={85}
                priority={false}
              />
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
};

export default HeroSection;
