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
  cloudSecurityServicesData,
  cloudSecuritySuccessData,
  cloudSecurityTechStackData,
} from "@/data/cloudSecuritydata";

const page = () => {
  const cloudSecurityProcesses = [
    {
      title: "Threat Assessment & Risk Analysis",
      description:
        "Identify potential security threats and vulnerabilities in your cloud infrastructure through comprehensive risk analysis.",
    },
    {
      title: "Security Strategy Development",
      description:
        "Create a customized cloud security strategy to protect your data and applications while aligning with business objectives.",
    },
    {
      title: "Secure Architecture Design",
      description:
        "Design robust and secure cloud architectures to safeguard your workloads and ensure resilience against cyber threats.",
    },
    {
      title: "Compliance & Governance Setup",
      description:
        "Implement policies and controls to ensure compliance with industry standards like GDPR, HIPAA, and SOC 2.",
    },
    {
      title: "Incident Response Planning",
      description:
        "Develop proactive incident response plans to quickly mitigate and recover from security breaches or incidents.",
    },
    {
      title: "Continuous Monitoring & Optimization",
      description:
        "Provide ongoing monitoring and optimization of your cloud security posture to adapt to evolving threats.",
    },
  ];

  const sectionsData = [
    cloudSecurityServicesData,
    cloudSecuritySuccessData,
    cloudSecurityTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749099977/cloudsecuirty_futlom.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Cloud Security Services", path: null },
        ]}
        title="Cloud Security Services"
        description="Protect your cloud infrastructure with our expert security services, ensuring robust protection, compliance, and peace of mind."
        ctaText="Start Your Cloud Security Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Cloud Security CTA clicked")}
      />

      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...cloudSecurityServicesData} />

            <DynamicDevelopmentSuccess {...cloudSecuritySuccessData} />

            <MultiPlatformHero
              title="Cloud Security Services"
              description="Safeguard your cloud environment with robust security solutions, including threat detection, compliance enforcement, and data protection."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with cloud security?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Cloud Security CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...cloudSecurityTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="cloud-security-process"
          title="Our Cloud Security Process"
          description="A strategic approach to securing your cloud environment and protecting your business from cyber threats."
          processes={cloudSecurityProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
