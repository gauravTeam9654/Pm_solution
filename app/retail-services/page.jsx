"use client";
import React from "react";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import ConsultingServices from "@/components/ui/shared/ConsultingServices";
import IndustryShowcase from "@/components/ui/IndustryShowcase";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import EnquirySection from "@/components/ui/EnquirySection";

const page = () => {
  const retailProcesses = [
    {
      title: "Retail Systems Assessment",
      description:
        "We evaluate your retail organization's current systems, workflows, and customer touchpoints to identify opportunities for digital transformation.",
    },
    {
      title: "Solution Design & Planning",
      description:
        "We create tailored retail technology solutions to meet your specific needs, enhancing customer experiences and operational efficiency.",
    },
    {
      title: "System Integration & Development",
      description:
        "We implement advanced retail technologies, ensuring seamless integration with existing point-of-sale systems, e-commerce platforms, and supply chain workflows.",
    },
    {
      title: "Staff Training & Adoption",
      description:
        "We provide specialized training for retail staff to ensure smooth adoption of new technologies and improved customer service.",
    },
    {
      title: "Compliance & Security Implementation",
      description:
        "We ensure all solutions comply with retail regulations (e.g., PCI DSS, GDPR) and implement robust security measures to protect customer data.",
    },
    {
      title: "Ongoing Support & Optimization",
      description:
        "We provide continuous monitoring, support, and optimization to ensure your retail systems deliver optimal performance and customer satisfaction.",
    },
  ];

  const advancedRetailServices = {
    title: "Advanced Retail Technology Solutions",
    subtitle:
      "Transform your retail business with cutting-edge technologies designed to enhance customer experiences, streamline operations, and drive sales growth.",
    services: [
      {
        title: "E-Commerce Platforms",
        description:
          "Implement robust e-commerce solutions to create seamless online shopping experiences, integrating with inventory and payment systems.",
        hasKnowMore: true,
      },
      {
        title: "Point-of-Sale (POS) Systems",
        description:
          "Deploy advanced POS solutions for fast, secure, and efficient in-store transactions, with support for omnichannel retail.",
        hasKnowMore: true,
      },
      {
        title: "AI-Powered Customer Insights",
        description:
          "Leverage artificial intelligence to analyze customer behavior, personalize marketing, and optimize product recommendations.",
        hasKnowMore: true,
      },
      {
        title: "Inventory Management Systems",
        description:
          "Integrate smart inventory solutions for real-time tracking, demand forecasting, and automated supply chain management.",
        hasKnowMore: true,
      },
      {
        title: "Customer Loyalty Platforms",
        description:
          "Develop loyalty programs and apps to engage customers, reward purchases, and build long-term brand loyalty.",
        hasKnowMore: true,
      },
      {
        title: "Augmented Reality Shopping",
        description:
          "Implement AR solutions for virtual try-ons, interactive product displays, and enhanced in-store and online shopping experiences.",
        hasKnowMore: true,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749110850/retailtech_anybpy.jpg"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Industries", path: "/industries" },
          { text: "Retail Services", path: null },
        ]}
        title="Retail Technology Services"
        description="Revolutionize retail operations with innovative technology solutions that enhance customer experiences, streamline operations, and drive sales growth."
        ctaText="Explore Retail Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Retail CTA clicked")}
        showTestimonial={false}
      />

      {/* <div className="bg-slate-800">
        <MultiPlatformHero />
      </div> */}

      <ConsultingServices {...advancedRetailServices} />
      {/* Extra Banner Section */}
      <div className="bg-slate-800 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Transforming Retail Through Innovation
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              We partner with retail organizations to deliver next-generation
              technology solutions that enhance customer engagement, optimize
              operations, and drive digital transformation across the retail
              ecosystem.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="bg-white/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Customer-Centric Solutions
              </h3>
              <p className="text-blue-100">
                Technology that prioritizes shopper needs
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Compliance Assured
              </h3>
              <p className="text-blue-100">PCI DSS and GDPR compliant</p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Rapid Implementation
              </h3>
              <p className="text-blue-100">
                Fast deployment with minimal disruption
              </p>
            </div>
          </div>
        </div>
      </div>
      <DaynmicProcessTimeline
        id="retail-process"
        title="Our Retail Technology Implementation Process"
        description="A comprehensive methodology for implementing retail technology solutions that ensure seamless integration, regulatory compliance, and enhanced customer experiences."
        processes={retailProcesses}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Retail Digital Transformation"
          description="Reimagine retail experiences with digital solutions that optimize operations, enhance customer engagement, and drive omnichannel growth."
        />
      </div>
      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
