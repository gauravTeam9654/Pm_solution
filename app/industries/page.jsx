"use client";
import React, { useState } from "react";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import TechStacks from "@/components/ui/TechStacks";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import EnquirySection from "@/components/ui/EnquirySection";
import Link from "next/link";
import {
  HeartPulse,
  DollarSign,
  ShoppingBag,
  GraduationCap,
} from "lucide-react";

const page = () => {
  const [hoveredIndustry, setHoveredIndustry] = useState(null);

  const industries = [
    {
      title: "Healthcare",
      description:
        "Innovative technology solutions to enhance patient care and streamline healthcare operations.",
      icon: <HeartPulse className="w-8 h-8" />,
      path: "/healthcare-services",
    },
    {
      title: "Finance",
      description:
        "Secure, scalable solutions to empower financial institutions and fintech innovation.",
      icon: <DollarSign className="w-8 h-8" />,
      path: "/finance-services",
    },
    {
      title: "Retail",
      description:
        "Elevate customer experiences with advanced e-commerce and omnichannel solutions.",
      icon: <ShoppingBag className="w-8 h-8" />,
      path: "/retail-services",
    },
    {
      title: "Education",
      description:
        "Transform learning with digital platforms and innovative edtech solutions.",
      icon: <GraduationCap className="w-8 h-8" />,
      path: "/education-services",
    },
  ];

  return (
    <>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749102255/bigdata_dxgbzy.avif"
        breadcrumb={[]}
        title="Industries We Empower"
        description="We deliver tailored technology solutions to drive innovation and growth across key industries."
        ctaText="Discover Our Impact"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Industries CTA clicked")}
        showTestimonial={false}
      />

      <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
              Transforming Industries
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mb-6 rounded-full"></div>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Our expertise drives digital transformation, delivering customized
              solutions to meet the unique needs of each industry.
            </p>
          </div>

          {/* Industries Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <Link
                href={industry.path}
                key={index}
                className="group relative bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                onMouseEnter={() => setHoveredIndustry(index)}
                onMouseLeave={() => setHoveredIndustry(null)}
              >
                {/* Industry Card */}
                <div className="p-6 relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center text-white mb-4 transition-transform duration-300 group-hover:scale-110">
                    {industry.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-slate-900 mb-2 group-hover:text-yellow-600 transition-colors duration-300">
                    {industry.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {industry.description}
                  </p>
                </div>

                {/* Hover Background Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-yellow-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    hoveredIndustry === index ? "opacity-100" : "opacity-0"
                  }`}
                ></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TechStacks />
      <div className="my-24 text-center container mx-auto px-4">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-10 md:p-12 mx-4 shadow-lg">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Elevate Your Industry?
          </h3>
          <p className="text-slate-200 text-base md:text-lg mb-6 max-w-xl mx-auto">
            Collaborate with us to unlock cutting-edge solutions tailored to
            your industry’s challenges and opportunities.
          </p>
          <Link
            href="/contact-us"
            className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-slate-900 font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-md"
          >
            Start Your Journey
          </Link>
        </div>
      </div>
      <IndustriesGrid />
      <EnquirySection />
    </>
  );
};

export default page;
