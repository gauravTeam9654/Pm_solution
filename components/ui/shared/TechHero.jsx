"use client";
import GradientButton from "../GradientButton";
const TechHero = ({
  title = "Your Amazing Product",
  subtitle = "Build the future with cutting-edge technology",
  description = "Transform your ideas into reality with our powerful platform designed for modern developers and businesses.",
  backgroundImage = "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749186973/cloudhero_sub1yi.avif",
  technologies = ["React", "Next.js", "TypeScript", "Tailwind CSS"],
}) => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-start px-6 py-20"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      <div className="container mx-auto">
        <div className="relative z-10 max-w-4xl w-full text-left ">
          <div className="space-y-8">
            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
                {title}
              </h1>

              <h2 className="text-xl lg:text-2xl xl:text-3xl text-gray-200 leading-relaxed font-light">
                {subtitle}
              </h2>

              <p className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-3xl">
                {description}
              </p>
            </div>

            {/* Technology Pills */}
            {technologies.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-yellow-400 border border-yellow-400/30 font-medium text-sm hover:bg-yellow-400/10 hover:scale-105 transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* CTA Button */}
            <div className="pt-8">
              <GradientButton text="CONTACT US" width="40%" showArrow={true} />
            </div>
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default TechHero;
