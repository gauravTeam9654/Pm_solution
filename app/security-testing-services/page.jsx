"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DynamicExpertiseSection from "@/components/ui/shared/DynamicExpertiseSection";
import DynamicTableOfContents from "@/components/ui/shared/DynamicTableOfContents";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";

import {
  securityTestingExpertiseData,
  securityTestingSuccessData,
  securityTestingTechStackData,
} from "@/data/securityTestingdata";

import Image from "next/image";
import Link from "next/link";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const securityTestingProcesses = [
    {
      title: "Threat Assessment",
      description:
        "Identify potential vulnerabilities and threats through comprehensive risk analysis.",
    },
    {
      title: "Test Planning & Strategy",
      description:
        "Develop a detailed security testing plan, including tools and methodologies.",
    },
    {
      title: "Vulnerability Scanning",
      description:
        "Perform automated and manual scans to detect weaknesses in the system.",
    },
    {
      title: "Penetration Testing",
      description:
        "Simulate real-world attacks to evaluate system resilience and security.",
    },
    {
      title: "Security Reporting",
      description:
        "Provide detailed reports on vulnerabilities and remediation recommendations.",
    },
    {
      title: "Compliance & Remediation",
      description:
        "Ensure compliance with industry standards and implement fixes to enhance security.",
    },
  ];

  const securityTestingData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735864/security_y558yg.jpg",
      alt: "Security Testing Solutions",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735864/security_y558yg.jpg 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735864/security_y558yg.jpg 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735864/security_y558yg.jpg 1280w",
    },
    title: "Why We Are the Best Choice for Security Testing",
    description:
      "Our expert team uses advanced tools and methodologies to protect your applications from threats and ensure compliance with industry standards.",
    features: [
      {
        title: "Comprehensive Threat Analysis",
        desc: "Identify and prioritize vulnerabilities with thorough assessments.",
      },
      {
        title: "Advanced Testing Tools",
        desc: "Leverage industry-leading tools for accurate and reliable results.",
      },
      {
        title: "Proven Expertise",
        desc: "Extensive experience delivering security testing across industries.",
      },
      {
        title: "Compliance Assurance",
        desc: "Ensure your systems meet GDPR, HIPAA, and other regulatory standards.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Us?",
      description:
        "Our expert team uses advanced tools and methodologies to protect your applications from threats and ensure compliance with industry standards.",
    },
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };
  const sectionsData = [securityTestingExpertiseData];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749040135/securitytesting_ahtdco.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Security Testing Services", path: null },
        ]}
        title="Security Testing Services"
        description="Safeguard your applications with our comprehensive security testing services, designed to identify vulnerabilities and ensure robust protection."
        ctaText="Start Your Security Testing Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Security Testing CTA clicked")}
      />

      <DynamicWhySection data={securityTestingData} imagePosition="left" />
      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection
              {...securityTestingExpertiseData}
              className="mb-16"
            />

            {/* <DynamicDevelopmentSuccess {...securityTestingSuccessData} className="mb-16" /> */}
            <MultiPlatformHero
              title="Security Testing Services"
              description="Protect your applications from vulnerabilities with comprehensive security testing, threat analysis, and risk mitigation strategies."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with security testing?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Security Testing CTA clicked")}
            />
          </div>
        </div>

        {/* <DynamicTechStack {...securityTestingTechStackData} /> */}
        {/* <IndustriesGrid /> */}
        <DaynmicProcessTimeline
          id="security-testing-process"
          title="Our Security Testing Process"
          description="A strategic approach to identifying vulnerabilities and ensuring robust application security."
          processes={securityTestingProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
