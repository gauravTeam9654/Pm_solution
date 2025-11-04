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
  const legacyModernizationProcesses = [
    {
      title: "Legacy System Assessment",
      description:
        "We analyze your existing legacy systems to identify inefficiencies, risks, and opportunities for modernization.",
    },
    {
      title: "Modernization Strategy Development",
      description:
        "We create a tailored roadmap to transition from legacy systems to modern, scalable, and efficient technologies.",
    },
    {
      title: "Architecture Redesign",
      description:
        "We design modern architectures that integrate with existing systems while enabling flexibility and future growth.",
    },
    {
      title: "System Migration & Implementation",
      description:
        "We execute seamless migration of legacy systems to modern platforms with minimal disruption to operations.",
    },
    {
      title: "User Training & Adoption",
      description:
        "We provide comprehensive training and change management to ensure smooth adoption of modernized systems.",
    },
    {
      title: "Continuous Optimization & Support",
      description:
        "We offer ongoing support and optimization to ensure modernized systems remain efficient, secure, and scalable.",
    },
  ];

  const coreLegacyModernizationServices = {
    title: "Core Legacy Modernization Services",
    subtitle:
      "Transform your outdated systems with our core legacy modernization services, designed to enhance performance, reduce costs, and enable digital transformation.",
    services: [
      {
        title: "Legacy System Evaluation",
        description:
          "Conduct in-depth assessments to identify inefficiencies and technical debt in legacy systems for targeted modernization.",
        hasKnowMore: true,
      },
      {
        title: "Cloud Migration & Modernization",
        description:
          "Migrate legacy systems to the cloud for improved scalability, cost-efficiency, and operational agility.",
        hasKnowMore: true,
      },
      {
        title: "Application Reengineering",
        description:
          "Rebuild legacy applications with modern frameworks to enhance functionality, performance, and maintainability.",
        hasKnowMore: false,
      },
      {
        title: "Data Modernization",
        description:
          "Transform legacy data systems into modern, accessible, and secure platforms for better analytics and insights.",
        hasKnowMore: true,
      },
      {
        title: "API Integration",
        description:
          "Enable seamless connectivity between legacy and modern systems through robust API development and integration.",
        hasKnowMore: false,
      },
      {
        title: "Legacy Security Upgrades",
        description:
          "Enhance the security of legacy systems with modern frameworks to protect against vulnerabilities and ensure compliance.",
        hasKnowMore: false,
      },
    ],
  };

  const advancedLegacyModernizationServices = {
    title: "Advanced Legacy Modernization Technologies",
    subtitle:
      "Leverage cutting-edge technologies to modernize legacy systems, ensuring your business stays competitive and future-ready in a digital world.",
    services: [
      {
        title: "Microservices Transformation",
        description:
          "Refactor legacy monolithic systems into microservices for improved scalability, flexibility, and faster development cycles.",
        hasKnowMore: true,
      },
      {
        title: "AI-Driven Modernization",
        description:
          "Utilize AI to analyze legacy systems, automate modernization processes, and optimize system performance.",
        hasKnowMore: false,
      },
      {
        title: "Blockchain Integration",
        description:
          "Modernize legacy processes with blockchain for enhanced security, transparency, and efficiency in transactions.",
        hasKnowMore: true,
      },
      {
        title: "IoT-Enabled Modernization",
        description:
          "Integrate IoT to modernize legacy assets, enabling real-time monitoring and data-driven decision-making.",
        hasKnowMore: false,
      },
      {
        title: "Low-Code Modernization",
        description:
          "Accelerate legacy system upgrades with low-code platforms for rapid development and deployment.",
        hasKnowMore: true,
      },
      {
        title: "Digital Twin for Legacy Systems",
        description:
          "Create digital twins of legacy systems to simulate upgrades, optimize performance, and reduce risks.",
        hasKnowMore: false,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749110123/legacy_bkgufd.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Legacy Modernization Services", path: null },
        ]}
        title="Legacy Modernization Services"
        description="Revitalize your business by modernizing legacy systems with scalable, secure, and efficient solutions that drive performance and enable digital transformation."
        ctaText="Explore Legacy Modernization Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Legacy Modernization CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...coreLegacyModernizationServices} />

      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="Legacy Modernization Services"
          description="Revitalize your outdated systems by modernizing legacy applications to improve performance, scalability, and maintainability."
        />
      </div>

      <ConsultingServices {...advancedLegacyModernizationServices} />

      <DaynmicProcessTimeline
        id="legacy-modernization-process"
        title="Our Legacy Modernization Methodology"
        description="A proven approach to modernizing legacy systems, ensuring seamless transitions, enhanced performance, and alignment with your business objectives."
        processes={legacyModernizationProcesses}
      />

      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
