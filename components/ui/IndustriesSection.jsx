import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  PlaySquare,
  ShoppingCart,
  TrendingUp,
  GraduationCap,
  Factory,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

const IndustriesSection = () => {
  const scrollContainerRef = useRef(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);

  const handleScroll = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = container.clientWidth;
    const newPosition =
      direction === "right"
        ? Math.min(scrollPosition + scrollAmount, maxScroll)
        : Math.max(scrollPosition - scrollAmount, 0);

    container.scrollTo({
      left: newPosition,
      behavior: "smooth",
    });

    setScrollPosition(newPosition);
  };

  // Update maxScroll when container loads or resizes
  const updateScrollLimits = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setMaxScroll(container.scrollWidth - container.clientWidth);
    }
  };

  // Add resize listener when component mounts
  useEffect(() => {
    updateScrollLimits();
    window.addEventListener("resize", updateScrollLimits);
    return () => window.removeEventListener("resize", updateScrollLimits);
  }, []);

  const industries = [
    {
      title: "Banking & Finance",
      description:
        "Secure, reliable financial solutions built for the modern economy with advanced security protocols and seamless integration.",
      icon: <Building2 size={24} className="text-primary" />,
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748861721/rupy_b4gh6c.avif",
      color: "bg-subtle",
      link: "/finance-services",
    },
    {
      title: "Media & Entertainment",
      description:
        "Engaging platforms that captivate audiences and drive content discovery with powerful analytics and personalization.",
      icon: <PlaySquare size={24} className="text-primary" />,
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748861723/media_hzyv6l.avif",
      color: "bg-subtle",
      link: "/virtual-reality-app-development",
    },
    {
      title: "Retail & E-commerce",
      description:
        "Frictionless shopping experiences that convert browsers to buyers with intelligent recommendation engines and secure payment gateways.",
      icon: <ShoppingCart size={24} className="text-primary" />,
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748861721/fashinecomarce_y5eamm.avif",
      color: "bg-subtle",
      link: "/retail-services",
    },
    {
      title: "Fintech",
      description:
        "Innovative solutions that redefine financial services for tomorrow with blockchain integration and AI-powered risk assessment.",
      icon: <TrendingUp size={24} className="text-primary" />,
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748861721/fintech_qv92cq.avif",
      color: "bg-subtle",
      link: "/financial-management-services",
    },
    {
      title: "Education & E-Learning",
      description:
        "Intelligent platforms that transform how knowledge is shared with adaptive learning paths and engagement metrics.",
      icon: <GraduationCap size={24} className="text-primary" />,
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748861721/study_anyj69.avif",
      color: "bg-subtle",
      link: "/education-services",
    },
    {
      title: "Manufacturing",
      description:
        "Smart production systems that optimize output and quality with IoT integration and predictive maintenance capabilities.",
      icon: <Factory size={24} className="text-primary" />,
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748861722/manufacturing_tvbyu0.avif",
      color: "bg-subtle",
      link: "/workforce-management-services",
    },
  ];

  return (
    <div className="w-full bg-main px-4 py-6 md:px-8 md:py-12 lg:px-8 lg:py-16   ">
      <div className=" container mx-auto">
        <div className="mb-12">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl sm:text-5xl font-bold text-dark mb-6 relative animate-fade-in">
                Industries We Cater to
                <span className="absolute -bottom-2 left-0 w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></span>
              </h2>

              <p className="text-lg font-semibold text-dark max-w-3xl">
                Get what you are looking for to fulfill your software
                development and outsourcing needs with our expertise across all
                in-demand technologies & platforms.
              </p>
            </div>

            <div className="hidden md:flex space-x-3">
              <button
                onClick={() => handleScroll("left")}
                disabled={scrollPosition <= 0}
                className={`p-3 rounded-full transition-all duration-300 ${
                  scrollPosition <= 0
                    ? "bg-subtle text-body"
                    : "bg-accent text-white "
                }`}
                aria-label="Scroll left"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => handleScroll("right")}
                disabled={scrollPosition >= maxScroll}
                className={`p-3 rounded-full transition-all duration-300 ${
                  scrollPosition >= maxScroll
                    ? "bg-subtle text-body"
                    : "bg-accent text-white "
                }`}
                aria-label="Scroll right"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto snap-x gap-4 pb-6 hide-scrollbar"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
          onScroll={(e) => setScrollPosition(e.target.scrollLeft)}
        >
          {industries.map((industry, index) => (
            <div
              key={index}
              className="min-w-[80%] md:min-w-[30%] lg:min-w-[20%] flex-shrink-0 snap-start"
              style={{ flex: "0 0 calc(16.666% - 14px)" }}
            >
              <Link href={industry.link} className="block">
                <div className="relative bg-base rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-500 h-80 group border border-light cursor-pointer">
                  {/* Content Container */}
                  <div className="absolute inset-0 p-5 z-10 flex flex-col">
                    <div className="mb-2 flex items-center">
                      <div className={`p-2 rounded-lg ${industry.color}`}>
                        {industry.icon}
                      </div>
                    </div>

                    <h3 className="font-bold text-lg text-dark mb-3">
                      {industry.title}
                    </h3>

                    <p className="text-dark text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {industry.description}
                    </p>

                    <div className="mt-auto pt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="inline-flex items-center text-primary font-medium text-sm">
                        Explore solutions{" "}
                        <ArrowRight
                          size={16}
                          className="ml-2 transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </div>

                  {/* Image Overlay */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[60%] z-20 group-hover:h-1/6 group-hover:opacity-0 transition-all duration-500 overflow-hidden"
                    style={{
                      clipPath: "polygon(0 0, 100% 8%, 100% 100%, 0% 100%)",
                    }}
                  >
                    <Image
                      src={industry.imageUrl}
                      alt={industry.title}
                      fill
                      className="object-cover object-center"
                      loading="lazy"
                      sizes="(max-width: 768px) 80vw, (max-width: 1024px) 30vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IndustriesSection;
