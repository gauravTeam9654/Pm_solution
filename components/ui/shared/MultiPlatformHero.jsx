import React from "react";
import Link from "next/link";

const MultiPlatformHero = ({
  title = "Build Multi-Platform Web Apps",
  description = "Reach users across devices and browsers with responsive, fast-loading, and user-focused interfaces.",
  buttonText = "CONTACT US",
  onButtonClick = null,
  backgroundColor = "bg-slate-800",
  className = "",
  imageSrc = "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750830488/banner_fgvjpw.webp",
  imageAlt = "banner-image",
}) => {
  return (
    <section
      className={`relative py-8 md:p-6  px-4 lg:py-6  rounded-[26px] flex items-center justify-center overflow-hidden ${backgroundColor} ${className}`}
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 border border-blue-400 rounded-full transform translate-x-32 -translate-y-32"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 border border-purple-400 rounded-full transform translate-x-16 translate-y-16"></div>
        <div className="absolute top-1/2 right-1/4 w-32 h-32 border border-indigo-400 rounded-full"></div>
      </div>

      {/* SVG Background Lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <path
          d="M100,200 Q400,50 700,300 T1200,250"
          stroke="url(#lineGradient)"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M200,400 Q500,200 800,500 T1300,450"
          stroke="url(#lineGradient)"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M0,600 Q300,400 600,700 T1100,650"
          stroke="url(#lineGradient)"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 w-full container mx-auto px-4 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-8 items-center">
          {/* Left Content Section */}
          <div className="flex flex-col justify-center items-start text-white space-y-8 lg:space-y-10">
            {/* Content Section */}
            <div className="w-full space-y-6 lg:space-y-8">
              <h1 className="text-2xl lg:text-4xl font-bold leading-tight lg:leading-[1.1]">
                {title}
              </h1>
              <p className="text-lg  lg:text-xl text-gray-300 leading-relaxed">
                {description}
              </p>
            </div>

            {/* CTA Button Section */}
            <div className="flex items-center pt-4">
              {onButtonClick ? (
                <button
                  onClick={onButtonClick}
                  className="group relative inline-flex items-center gap-4 px-8 py-4 bg-transparent border-2 border-white rounded-full text-white font-semibold text-lg hover:bg-white hover:text-slate-800 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/30"
                >
                  <span className="relative z-10">{buttonText}</span>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:bg-slate-800 transition-colors duration-300">
                    <svg
                      className="w-6 h-6 text-slate-800 group-hover:text-white transition-colors duration-300 transform group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                </button>
              ) : (
                <Link href="/contact-us">
                  <span className="group relative inline-flex items-center gap-4 px-8 py-4 bg-transparent border-2 border-white rounded-full text-white font-semibold text-lg hover:bg-white hover:text-slate-800 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/30 cursor-pointer">
                    <span className="relative z-10">{buttonText}</span>
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:bg-slate-800 transition-colors duration-300">
                      <svg
                        className="w-6 h-6 text-slate-800 group-hover:text-white transition-colors duration-300 transform group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </div>
                  </span>
                </Link>
              )}
            </div>
          </div>

          {/* Right Image Section */}
          <div className="flex justify-center lg:justify-end">
            {imageSrc ? (
              <div className="relative w-full max-w-lg">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="w-full h-auto  "
                />
                {/* Image overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-800/20 to-transparent rounded-2xl"></div>
              </div>
            ) : (
              /* Placeholder for image */
              <div className="relative w-full max-w-lg h-80 lg:h-96 bg-slate-700/50 rounded-2xl border-2 border-dashed border-slate-600 flex items-center justify-center">
                <div className="text-center text-slate-400">
                  <svg
                    className="w-16 h-16 mx-auto mb-4 opacity-50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-sm">Add your image here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MultiPlatformHero;
