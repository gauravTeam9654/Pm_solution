"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DynamicExpertiseSection from "@/components/ui/shared/DynamicExpertiseSection";
import DynamicTableOfContents from "@/components/ui/shared/DynamicTableOfContents";
import DynamicDevelopmentSuccess from "@/components/ui/shared/DynamicDevelopmentSuccess";
import DynamicTechStack from "@/components/ui/shared/DynamicTechStack";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";
import {
  qualityAssuranceServicesData,
  qualityAssuranceSuccessData,
  qualityAssuranceTechStackData,
} from "@/data/qualityassurancedata";

import Image from "next/image";
import Link from "next/link";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const qualityAssuranceProcesses = [
    {
      title: "Requirement Analysis",
      description:
        "Analyze project requirements to define quality objectives and testing scope.",
    },
    {
      title: "Test Planning",
      description:
        "Develop a detailed test strategy, including test cases, tools, and methodologies.",
    },
    {
      title: "Test Environment Setup",
      description:
        "Configure controlled environments to simulate real-world conditions for accurate testing.",
    },
    {
      title: "Test Execution",
      description:
        "Perform manual and automated tests to validate functionality, performance, and security.",
    },
    {
      title: "Defect Tracking & Reporting",
      description:
        "Identify, document, and track defects to ensure timely resolution and quality assurance.",
    },
    {
      title: "Quality Optimization",
      description:
        "Provide recommendations and implement improvements to enhance overall software quality.",
    },
  ];

  const qualityAssuranceData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735898/qualty_ca4z4u.jpg",
      alt: "Quality Assurance Solutions",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735898/qualty_ca4z4u.jpg 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735898/qualty_ca4z4u.jpg 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735898/qualty_ca4z4u.jpg 1280w",
    },
    title: "Why We Are the Best Choice for Quality Assurance",
    description:
      "Our expert QA team leverages advanced methodologies and tools to ensure your software is robust, secure, and user-friendly.",
    features: [
      {
        title: "Thorough Testing Approach",
        desc: "Comprehensive testing to ensure functionality, performance, and security.",
      },
      {
        title: "Advanced QA Tools",
        desc: "Utilizing industry-leading tools for accurate and efficient testing.",
      },
      {
        title: "Proven Expertise",
        desc: "Extensive experience delivering QA solutions across diverse industries.",
      },
      {
        title: "Continuous Improvement",
        desc: "Iterative processes to enhance software quality and user satisfaction.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Us?",
      description:
        "Our expert QA team leverages advanced methodologies and tools to ensure your software is robust, secure, and user-friendly.",
    },
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };

  const sectionsData = [
    qualityAssuranceServicesData,
    // qualityAssuranceSuccessData,
    qualityAssuranceTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749040135/qualityasurnace_unjaga.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Quality Assurance Services", path: null },
        ]}
        title="Quality Assurance Services"
        description="Ensure your software meets the highest standards with our comprehensive quality assurance services, designed to deliver reliable and high-performing solutions."
        ctaText="Start Your QA Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Quality Assurance CTA clicked")}
      />

      <DynamicWhySection data={qualityAssuranceData} imagePosition="left" />
      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection
              {...qualityAssuranceServicesData}
              className="mb-16"
            />

            {/* <DynamicDevelopmentSuccess {...qualityAssuranceSuccessData} className="mb-16" /> */}

            <MultiPlatformHero
              title="Quality Assurance Services"
              description="Ensure your software meets the highest standards with comprehensive QA strategies, rigorous testing, and continuous improvement practices."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with quality assurance?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Quality Assurance CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...qualityAssuranceTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="quality-assurance-process"
          title="Our Quality Assurance Process"
          description="A strategic approach to ensuring your software meets the highest quality standards through rigorous testing and optimization."
          processes={qualityAssuranceProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
