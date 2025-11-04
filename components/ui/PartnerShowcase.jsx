"use client";
import React from "react";
import { motion, useAnimation, useInView } from "framer-motion";

const PartnerShowcase = () => {
  const partners = [
    "https://katchintech.com/images/microsoft-80658_1280.webp",
    "https://katchintech.com/images/Amazon_Web_Services_Logo.svg%20(1).png",
    "https://katchintech.com/images/google.png",
    "https://katchintech.com/images/ambition.png",
    "https://katchintech.com/images/clutch-co.svg",
  ];

  // Duplicate partners array for smoother infinite scroll
  const duplicatedPartners = [
    ...partners,
    ...partners,
    ...partners,
    ...partners,
  ];

  const containerRef = React.useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });
  const controls = useAnimation();

  React.useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  return (
    <div className="wflex flex-col   px-4 py-4 md:px-8 md:py-8 lg:px-8 lg:py-12  ">
      <div className="container mx-auto">
        {/* Logo carousel */}
        <div className="text-center mb-8 md:mb-12">
          <div className="w-full overflow-hidden relative py-4 hide-scrollbar">
            <div className="flex gap-6 md:gap-10 animate-scroll whitespace-nowrap">
              {duplicatedPartners.map((logo, index) => (
                <div
                  key={`${index}-${logo}`}
                  className="inline-flex shrink-0 items-center justify-center px-2"
                >
                  <img
                    src={logo}
                    alt={`Partner ${index + 1}`}
                    className="max-w-[80px] md:max-w-[150px] max-h-[40px] md:max-h-[80px] object-contain opacity-70 hover:opacity-100 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
            {/* Gradient overlays for smoother effect */}
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10"></div>
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10"></div>
          </div>
        </div>

        {/* Image + content layout */}
        <div ref={containerRef} className="relative">
          {/* Full image container */}
          <motion.div
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { opacity: 0.8 },
              visible: {
                opacity: 1,
                transition: { duration: 0.5, ease: "easeOut" },
              },
            }}
            className="relative rounded-xl md:rounded-2xl overflow-hidden shadow"
          >
            <img
              src="https://tecnologia.vamtam.com/wp-content/uploads/2023/03/GettyImages-1430330223-2048x922.jpg"
              alt="Our team providing solutions"
              className="w-full h-auto max-h-[300px] md:max-h-[600px] object-cover"
            />
          </motion.div>

          {/* Floating content panel */}
          <motion.div
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { x: -50, opacity: 0 },
              visible: {
                x: 0,
                opacity: 1,
                transition: { delay: 0.3, duration: 0.6, ease: "easeOut" },
              },
            }}
            className=" hidden md:block absolute md:top-1/2 md:-translate-y-1/2 top-4 -left-2 md:-left-6 w-[calc(100%-16px)] md:w-full max-w-md bg-subtle backdrop-blur-sm p-4 md:p-8 rounded-lg md:rounded-xl shadow border mx-2"
          >
            <h2 className="text-xl md:text-3xl font-bold text-body mb-4 md:mb-6">
              We deliver{" "}
              <span className="text-accent">exceptional solutions</span> that
              drive growth
            </h2>

            <div className="space-y-3 md:space-y-5">
              {/* Content item 1 */}
              <div className="flex items-start gap-3 md:gap-4 group">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <svg
                      className="w-4 h-4 md:w-5 md:h-5 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-body  text-sm md:text-base">
                    Tailored Approach
                  </h3>
                  <p className="text-muted  text-xs md:text-sm">
                    Custom solutions designed for your specific business needs
                  </p>
                </div>
              </div>

              {/* Content item 2 */}
              <div className="flex items-start gap-3 md:gap-4 group">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <svg
                      className="w-4 h-4 md:w-5 md:h-5 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-body text-sm md:text-base">
                    Expert Team
                  </h3>
                  <p className="text-muted  text-xs md:text-sm">
                    Seasoned professionals with industry-leading expertise
                  </p>
                </div>
              </div>

              {/* Content item 3 */}
              <div className="flex items-start gap-3 md:gap-4 group">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <svg
                      className="w-4 h-4 md:w-5 md:h-5 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-body text-sm md:text-base">
                    Proven Results
                  </h3>
                  <p className="text-muted text-xs md:text-sm">
                    Demonstrated success across multiple industries
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating testimonial card */}
          <motion.div
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { y: 50, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { delay: 0.6, duration: 0.6, ease: "easeOut" },
              },
            }}
            className=" hidden md:block absolute bottom-4 md:bottom-8 -right-2 md:-right-8 w-[calc(100%-32px)] md:w-full max-w-xs bg-subtle backdrop-blur-sm p-4 md:p-6 rounded-lg md:rounded-xl shadow border mx-2"
          >
            <div className="flex items-center gap-1 md:gap-2 mb-2 md:mb-3">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-4 h-4 md:w-5 md:h-5 text-accent"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-muted italic text-xs md:text-sm mb-2 md:mb-4">
              "Their team transformed our digital infrastructure with innovative
              solutions that increased our operational efficiency by 40%."
            </p>
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-subtle overflow-hidden">
                <img
                  src="https://randomuser.me/api/portraits/women/45.jpg"
                  alt="Client"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-medium text-primary text-sm md:text-base">
                  Sarah Johnson
                </p>
                <p className="text-xs text-muted">CTO, TechCorp</p>
              </div>
            </div>
          </motion.div>
        </div>

        <style jsx>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(calc(-100% / 4));
            }
          }
          .animate-scroll {
            animation: scroll 30s linear infinite;
            width: calc(400%);
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .bg-gradient-to-r.from-background {
            background-image: linear-gradient(
              to right,
              var(--background),
              transparent
            );
          }
          .bg-gradient-to-l.from-background {
            background-image: linear-gradient(
              to left,
              var(--background),
              transparent
            );
          }

          @media (max-width: 768px) {
            @keyframes scroll {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(calc(-100% / 2));
              }
            }
            .animate-scroll {
              animation: scroll 20s linear infinite;
              width: calc(200%);
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default PartnerShowcase;
