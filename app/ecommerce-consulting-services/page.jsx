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
  ecommerceExpertiseData,
  ecommerceSuccessData,
  ecommerceTechStackData,
} from "@/data/consultingData";

const page = () => {
  const sampleProcesses = [
    {
      title: "Requirement Gathering",
      description:
        "We collect detailed e-commerce requirements to define your platform’s goals.",
    },
    {
      title: "E-commerce Architecture & Design",
      description:
        "We design scalable e-commerce architectures and intuitive UI/UX for seamless shopping experiences.",
    },
    {
      title: "E-commerce Development",
      description:
        "Our developers build robust online platforms, payment systems, and inventory integrations.",
    },
    {
      title: "Quality Assurance",
      description:
        "Rigorous testing ensures reliable, secure, and high-performing e-commerce features.",
    },
    {
      title: "E-commerce Launch",
      description:
        "We deploy your online platform with optimized infrastructure and CI/CD pipelines.",
    },
    {
      title: "Ongoing Support",
      description:
        "We provide maintenance, monitoring, and enhancements to keep your platform competitive.",
    },
  ];

  const sectionsData = [
    ecommerceExpertiseData,
    ecommerceSuccessData,
    ecommerceTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748954114/topappdevcompony_nbkx69.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Ecommerce-consulting-services", path: null },
        ]}
        title="Custom E-commerce Consulting"
        description="Elevate your business with tailored e-commerce solutions. From planning to launch, we deliver scalable, secure, and customer-focused platforms."
        ctaText="Start Your E-commerce Project"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("E-commerce Consulting CTA clicked")}
      />

      <div className="">
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content - 70% */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            {/* Expertise Section */}
            <DynamicExpertiseSection {...ecommerceExpertiseData} />

            {/* Success Section */}
            <DynamicDevelopmentSuccess {...ecommerceSuccessData} />
            <MultiPlatformHero
              title="eCommerce Consulting Services"
              description="Accelerate your online business growth with expert eCommerce strategy, platform selection, and conversion optimization consulting."
            />
          </div>

          {/* Right Sidebar - 30% */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Ready to build your e-commerce platform?"
              ctaButtonText="Contact Us"
              onCtaClick={() => console.log("CTA clicked")}
            />
          </div>
        </div>

        {/* Tech Stack Section */}
        <DynamicTechStack {...ecommerceTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="ecommerce-consulting-process"
          title="Our E-commerce Consulting Process"
          description="Here is a streamlined overview of our custom e-commerce consulting workflow."
          processes={sampleProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
