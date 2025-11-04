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
  const financeProcesses = [
    {
      title: "Financial Systems Assessment",
      description:
        "We evaluate your organization's current financial systems, workflows, and requirements to identify opportunities for digital transformation.",
    },
    {
      title: "Solution Design & Planning",
      description:
        "We create tailored financial technology solutions to meet your specific needs, ensuring scalability and compliance with regulations.",
    },
    {
      title: "System Integration & Development",
      description:
        "We implement advanced financial technologies, ensuring seamless integration with existing systems and workflows.",
    },
    {
      title: "Staff Training & Adoption",
      description:
        "We provide specialized training for finance professionals to ensure smooth adoption of new technologies and enhanced operational efficiency.",
    },
    {
      title: "Compliance & Security Implementation",
      description:
        "We ensure all solutions comply with financial regulations (e.g., PCI DSS, GDPR, SOX) and implement robust security measures to protect sensitive data.",
    },
    {
      title: "Ongoing Support & Optimization",
      description:
        "We provide continuous monitoring, support, and optimization to ensure your financial systems deliver optimal performance and business outcomes.",
    },
  ];

  const advancedFinanceServices = {
    title: "Advanced Financial Technology Solutions",
    subtitle:
      "Transform your financial organization with cutting-edge technologies designed to enhance operational efficiency, ensure regulatory compliance, and drive business growth.",
    services: [
      {
        title: "Digital Banking Platforms",
        description:
          "Implement comprehensive digital banking solutions to streamline customer experiences, improve transaction efficiency, and enhance account management.",
        hasKnowMore: true,
      },
      {
        title: "Fintech Payment Solutions",
        description:
          "Deploy advanced payment processing platforms enabling secure, fast, and scalable transactions across multiple channels.",
        hasKnowMore: true,
      },
      {
        title: "AI-Powered Financial Analytics",
        description:
          "Leverage artificial intelligence for predictive analytics, risk assessment, and personalized financial product recommendations.",
        hasKnowMore: true,
      },
      {
        title: "Blockchain for Financial Transactions",
        description:
          "Implement blockchain solutions for secure, transparent, and efficient transaction processing, smart contracts, and fraud prevention.",
        hasKnowMore: true,
      },
      {
        title: "Fraud Detection & Prevention",
        description:
          "Integrate advanced fraud detection systems using AI and machine learning to monitor and mitigate financial risks in real-time.",
        hasKnowMore: true,
      },
      {
        title: "Robo-Advisory Platforms",
        description:
          "Develop automated investment advisory solutions to provide personalized financial planning and portfolio management for clients.",
        hasKnowMore: true,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749110905/fincial_o3evzo.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Industries", path: "/industries" },
          { text: "Financial Services", path: null },
        ]}
        title="Financial Technology Services"
        description="Revolutionize financial operations with innovative technology solutions that enhance efficiency, improve customer experiences, and ensure regulatory compliance."
        ctaText="Explore Financial Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Financial CTA clicked")}
        showTestimonial={false}
      />

      {/* <div className="bg-slate-800">
        <MultiPlatformHero />
      </div> */}

      <ConsultingServices {...advancedFinanceServices} />
      {/* Extra Banner Section */}
      <div className="bg-slate-800 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Transforming Finance Through Innovation
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              We partner with financial organizations to deliver next-generation
              technology solutions that enhance customer experiences, reduce
              operational costs, and drive digital transformation across the
              financial ecosystem.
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
                Technology that prioritizes client needs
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
              <p className="text-blue-100">PCI DSS, GDPR, and SOX compliant</p>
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
        id="finance-process"
        title="Our Financial Technology Implementation Process"
        description="A comprehensive methodology for implementing financial technology solutions that ensure seamless integration, regulatory compliance, and improved business outcomes."
        processes={financeProcesses}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Finance Digital Solutions"
          description="Drive innovation in financial services with secure, scalable digital platforms designed for seamless transactions, compliance, and user trust."
        />
      </div>
      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
