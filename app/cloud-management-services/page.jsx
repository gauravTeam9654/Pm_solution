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
  cloudManagementServicesData,
  cloudManagementSuccessData,
  cloudManagementTechStackData,
} from "@/data/cloudmangmentdata";

import Link from "next/link";
import Image from "next/image";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const cloudManagementProcesses = [
    {
      title: "Cloud Strategy Development",
      description:
        "Define a comprehensive cloud strategy to align with your business objectives.",
    },
    {
      title: "Resource Provisioning",
      description:
        "Set up and configure cloud resources for optimal performance and scalability.",
    },
    {
      title: "Performance Monitoring",
      description:
        "Continuously monitor cloud infrastructure to ensure reliability and efficiency.",
    },
    {
      title: "Cost Optimization",
      description:
        "Analyze and optimize cloud spending to maximize ROI and reduce costs.",
    },
    {
      title: "Security Management",
      description:
        "Implement robust security measures to protect cloud environments from threats.",
    },
    {
      title: "Ongoing Support & Maintenance",
      description:
        "Provide proactive support and updates to ensure seamless cloud operations.",
    },
  ];

  const cloudManagementData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750737106/cloudmangment_kfwode.avif",
      alt: "Cloud Management Solutions",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750737106/cloudmangment_kfwode.avif 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750737106/cloudmangment_kfwode.avif 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750737106/cloudmangment_kfwode.avif 1280w",
    },
    title: "How Cloud Management Scales Your Business",
    description:
      "Our cloud management solutions empower your business with scalable, secure, and cost-efficient cloud operations tailored to drive growth.",
    features: [
      {
        title: "Scalable Infrastructure",
        desc: "Dynamically scale cloud resources to meet demand and support growth.",
      },
      {
        title: "CostEfficiency",
        desc: "Optimize cloud spending to ensure your business scales cost-effectively.",
      },
      {
        title: "EnhanceSecurity",
        desc: "Implement robust security measures to protect your cloud environment.",
      },
      {
        title: "ProactiveManagement",
        desc: "Continuous monitoring and support to ensure uninterrupted operations.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Us?",
      description:
        "Our cloud management solutions empower your business with scalable, secure, and cost-efficient cloud operations tailored to drive growth.",
    },
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };
  const sectionsData = [
    cloudManagementServicesData,
    cloudManagementSuccessData,
    cloudManagementTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749099981/cloudmangement2_qckocd.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Cloud Management Services", path: null },
        ]}
        title="Cloud Management Services"
        description="Maximize your cloud potential with our expert cloud management services, ensuring scalability, security, and operational efficiency."
        ctaText="Start Your Cloud Management Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Cloud Management CTA clicked")}
      />

      <DynamicWhySection data={cloudManagementData} imagePosition="left" />
      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...cloudManagementServicesData} />

            <DynamicDevelopmentSuccess {...cloudManagementSuccessData} />

            <MultiPlatformHero
              title="Cloud Management Services"
              description="Optimize, monitor, and secure your cloud infrastructure with end-to-end cloud management solutions tailored to your business needs."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with cloud management?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Cloud Management CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...cloudManagementTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="cloud-management-process"
          title="Our Cloud Management Process"
          description="A strategic approach to managing your cloud infrastructure for optimal performance and scalability."
          processes={cloudManagementProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
