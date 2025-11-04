"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronRight, Check, ArrowRight } from "lucide-react";
import GradientButton from "./GradientButton";

const BannerComponent = ({
  title = "Power Growth with Custom Tech",
  description = "Our tailored software solutions help your business move faster, operate smarter, and scale with confidence. The future-ready digital solutions will directly boost your bottom line.",
  buttonText = "Contact Us",
  stats = [
    { label: "50+ Experts", value: "50+" },
    { label: "Years Experience", value: "6+" },
    { label: "Happy Customers", value: "200+" },
  ],
  backgroundImage = "",
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className=" w-full py-6 lg:py-0 lg:pb-0 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="">
        <div className="grid md:grid-cols-2 gap-0 items-center">
          <div
            className={`space-y-8 transition-all duration-700 transform ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="space-y-6 px-4 md:pl-12 lg:pl-20">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-center lg:text-start">
                {title}
              </h1>

              <p className="text-lg font-bold text-white/90 leading-relaxed max-w-lg text-center lg:text-start">
                {description}
              </p>

              <div className="mt-4 text-center lg:text-start">
                <GradientButton
                  text="CONTACT US"
                  width="40%"
                  showArrow={true}
                />
              </div>
            </div>
          </div>

          {/* Right image section with floating card effect */}
          <div
            className={`hidden relative h-full mt-6 lg:mt-0 lg:flex items-center justify-end transition-all duration-1000 delay-300 transform ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="relative w-full max-w-lg">
              <div className="relative overflow-hidden group">
                <Image
                  src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748867447/bannerimage_d2mtvh.avif"
                  alt="Business growth illustration"
                  width={600}
                  height={400}
                  className="w-full h-[400px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  quality={85}
                  priority={false}
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-60"></div>

                {/* Floating info card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 transform transition-transform duration-500 group-hover:translate-y-1">
                  <div className="flex items-start space-x-3">
                    <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                      <Check className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">
                        Industry-Leading Results
                      </h3>
                      <p className="text-white/80 text-sm">
                        Trusted by Fortune 500 companies
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerComponent;
