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
import FAQSection from "@/components/ui/FAQSection";

import {
  cloudConsultingServicesData,
  cloudConsultingSuccessData,
  cloudConsultingTechStackData,
} from "@/data/cloudConsultingdata";

const page = () => {
  const cloudConsultingProcesses = [
    {
      title: "Cloud Strategy Consulting",
      description:
        "Develop a tailored cloud strategy aligned with your business goals and digital transformation objectives.",
    },
    {
      title: "Cloud Assessment & Planning",
      description:
        "Evaluate your current infrastructure and create a roadmap for cloud adoption or optimization.",
    },
    {
      title: "Architecture Design",
      description:
        "Design scalable and secure cloud architectures to support your business applications and workloads.",
    },
    {
      title: "Cost & Performance Analysis",
      description:
        "Analyze cloud costs and performance to recommend solutions that maximize efficiency and ROI.",
    },
    {
      title: "Security & Compliance Consulting",
      description:
        "Provide guidance on securing cloud environments and ensuring compliance with industry standards.",
    },
    {
      title: "Cloud Migration & Optimization",
      description:
        "Support seamless migration to the cloud and ongoing optimization for performance and cost savings.",
    },
  ];

  const sectionsData = [
    cloudConsultingServicesData,
    cloudConsultingSuccessData,
    cloudConsultingTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749099980/cloudcompounting_anc6m0.jpg"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Cloud Consulting Service", path: null },
        ]}
        title="Cloud Consulting Services"
        description="Unlock the full potential of the cloud with our expert consulting services, designed to drive scalability, security, and business success."
        ctaText="Start Your Cloud Consulting Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Cloud Consulting CTA clicked")}
      />

      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...cloudConsultingServicesData} />

            <DynamicDevelopmentSuccess {...cloudConsultingSuccessData} />

            <MultiPlatformHero
              title="Cloud Consulting Services"
              description="Leverage expert cloud consulting to build scalable, secure, and cost-effective cloud strategies tailored to your business goals."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with cloud consulting?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Cloud Consulting CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...cloudConsultingTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="cloud-consulting-process"
          title="Our Cloud Consulting Process"
          description="A strategic approach to guiding your business through cloud adoption and optimization."
          processes={cloudConsultingProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <FAQSection />
      </div>
    </div>
  );
};

export default page;
