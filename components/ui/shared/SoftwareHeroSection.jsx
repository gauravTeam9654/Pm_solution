import React from "react";
import { ArrowRight, CheckCircle, Zap, Code, Shield } from "lucide-react";

const SoftwareHeroSection = ({
  title = "Modern Software Development Platform",
  subtitle = "ENTERPRISE GRADE SOLUTIONS",
  description = "Ship production-ready code faster with our AI-powered development suite. Trusted by 500+ engineering teams worldwide.",
  buttonText = "Get Started",
  imageUrl = "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
  backgroundImageUrl = "https://img.freepik.com/premium-photo/html-system-websites-concept_23-2150323552.jpg?semt=ais_hybrid&w=740",
  tags = ["AI-Assisted", "CI/CD Integrated", "Cloud Native"],
}) => {
  const features = [
    { text: "AI-Assisted Coding", color: "bg-[#6B21A8]" },
    { text: "CI/CD Integration", color: "bg-[#6B21A8]" },
    { text: "Cloud Native Solutions", color: "bg-[#6B21A8]" },
  ];

  const stats = [
    { value: "15+", label: "years experience" },
    { value: "26K", label: "projects success" },
    { value: "98%", label: "satisfied rate" },
  ];

  return (
    <div
      className="relative min-h-[80vh] overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImageUrl})` }}
    >
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/50  z-0"></div>

      {/* Content container */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 h-full flex items-center py-12 z-10">
        {/* Left side: Text and CTAs */}
        <div className="w-full lg:w-1/2 space-y-6">
          {/* Headings */}
          <div className="space-y-3">
            <h2 className="text-base font-semibold text-[#D8B4FE] uppercase tracking-wider">
              {subtitle}
            </h2>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-white">
              {title}
            </h1>
            <p className="text-base text-[#E9D5FF] leading-relaxed max-w-md">
              {description}
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-2.5 bg-[#6B21A8] hover:bg-[#7C3AED] text-white font-medium rounded-md transition-all duration-300 flex items-center gap-2">
              {buttonText} <ArrowRight size={18} />
            </button>
            <button className="px-6 py-2.5 bg-transparent hover:bg-[#350558]/30 text-[#E9D5FF] font-medium rounded-md border border-[#6B21A8]/50 transition-all duration-300">
              Start Project
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 pt-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <h3 className="text-xl font-bold text-white">{stat.value}</h3>
                <p className="text-xs text-[#D8B4FE]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right side: Image and floating tags */}
        <div className="hidden lg:block w-1/2 relative pl-6">
          {/* Image with clean card effect */}
          <div className="relative group">
            <div className="absolute -inset-1.5 bg-[#6B21A8]/10 rounded-lg blur-md opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
            <img
              src={imageUrl}
              alt="Software development"
              className="relative w-full h-[50vh] object-cover rounded-lg shadow-lg transform group-hover:scale-102 transition-transform duration-300"
            />
          </div>

          {/* Floating tags */}
          {features.map((feature, index) => (
            <div
              key={index}
              className={`absolute flex items-center gap-1.5 p-2 rounded-full text-xs font-medium text-white bg-[#350558]/70 shadow-md backdrop-blur-sm animate-float`}
              style={{
                top: index === 0 ? "10%" : index === 1 ? "30%" : "50%",
                right: index === 0 ? "8%" : index === 1 ? "4%" : "12%",
                animationDelay: `${index * 0.5}s`,
              }}
            >
              <div className={`${feature.color} w-3 h-3 rounded-full`}></div>
              <span>{feature.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Custom animation for floating tags */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-float {
          animation: float 3.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SoftwareHeroSection;
