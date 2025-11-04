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
import EnquirySection from "@/components/ui/EnquirySection";
import {
  storeExpertiseData,
  storeSuccessData,
  storeTechStackData,
} from "@/data/storeData";

const page = () => {
  const sampleProcesses = [
    {
      title: "Requirement Gathering",
      description:
        "We collect detailed retail and e-commerce requirements to define your store’s goals.",
    },
    {
      title: "Store Architecture & Design",
      description:
        "We design scalable store architectures and intuitive UI/UX for seamless shopping experiences.",
    },
    {
      title: "Store Development",
      description:
        "Our developers build robust storefronts, payment systems, and inventory integrations.",
    },
    {
      title: "Quality Assurance",
      description:
        "Rigorous testing ensures reliable, secure, and high-performing store features.",
    },
    {
      title: "Store Launch",
      description:
        "We deploy your online store with optimized infrastructure and CI/CD pipelines.",
    },
    {
      title: "Ongoing Support",
      description:
        "We provide maintenance, monitoring, and enhancements to keep your store competitive.",
    },
  ];

  const sectionsData = [
    storeExpertiseData,
    storeSuccessData,
    storeTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749036304/storedev_pjavrz.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Store-development-services", path: null },
        ]}
        title="Custom Store Development"
        description="Elevate your retail business with tailored e-commerce and store solutions. From planning to launch, we deliver scalable, secure, and customer-focused platforms."
        ctaText="Start Your Store Project"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Store Development CTA clicked")}
      />

      <div className="">
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content - 70% */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            {/* Expertise Section */}
            <DynamicExpertiseSection {...storeExpertiseData} />

            {/* Success Section */}
            <DynamicDevelopmentSuccess {...storeSuccessData} />

            <MultiPlatformHero
              title="Ecommerce Services"
              description="Deliver engaging, scalable, and secure ecommerce platforms to enhance customer experience and drive sales."
            />
          </div>

          {/* Right Sidebar - 30% */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Ready to build your store?"
              ctaButtonText="Contact Us"
              onCtaClick={() => console.log("CTA clicked")}
            />
          </div>
        </div>

        {/* Tech Stack Section */}
        <DynamicTechStack {...storeTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="store-development-process"
          title="Our Store Development Process"
          description="Here is a streamlined overview of our custom store development workflow."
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
