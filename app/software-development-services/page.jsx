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
  softwareExpertiseData,
  softwareTechStackData,
  softwareSuccessData,
} from "@/data/softwareData";

const page = () => {
  const sampleProcesses = [
    {
      title: "Requirement Gathering",
      description:
        "We gather detailed business requirements and define software goals.",
    },
    {
      title: "Architecture & Design",
      description:
        "We plan system architecture and UI/UX designs for an intuitive experience.",
    },
    {
      title: "Development",
      description: "Our engineers build scalable backend and frontend systems.",
    },
    {
      title: "Quality Assurance",
      description:
        "Rigorous testing ensures software reliability, performance, and security.",
    },
    {
      title: "Deployment",
      description:
        "We deploy your solution on the right infrastructure with CI/CD pipelines.",
    },
    {
      title: "Ongoing Support",
      description: "We offer maintenance, monitoring, and future enhancements.",
    },
  ];

  const sectionsData = [
    softwareExpertiseData,
    softwareSuccessData,
    softwareTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748848992/custmimage_sbdmkc.avif"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          { text: "Services", onClick: () => console.log("Services clicked") },
          { text: "Software Development", onClick: null },
        ]}
        title="Custom Software Development"
        description="Transform your business with tailor-made software solutions. From planning to deployment, we deliver scalable, secure, and future-ready applications."
        ctaText="Start Your Software Project"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Software Development CTA clicked")}
      />

      <div className="">
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content - 70% */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            {/* Expertise Section */}
            <DynamicExpertiseSection {...softwareExpertiseData} />

            {/* Success Section */}
            <DynamicDevelopmentSuccess {...softwareSuccessData} />

            <MultiPlatformHero
              title="Software Development Services"
              description="Custom software solutions tailored to your business needs, ensuring scalability, efficiency, and innovation."
            />
          </div>

          {/* Right Sidebar - 30% */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Ready to build your software?"
              ctaButtonText="Contact Us"
              onCtaClick={() => console.log("CTA clicked")}
            />
          </div>
        </div>

        {/* Tech Stack Section */}
        <DynamicTechStack {...softwareTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="software-development-process"
          title="Our Software Development Process"
          description="Here is a streamlined overview of our custom software development workflow."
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
