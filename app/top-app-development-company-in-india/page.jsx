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
  appDevelopmentSuccessData,
  appDevelopmentExpertiseData,
  appDevelopmentTechStackData,
} from "@/data/topappindiadata";

const page = () => {
  const appDeploymentProcesses = [
    {
      title: "Environment Setup",
      description:
        "We prepare the deployment environment by configuring servers, containers, or cloud platforms.",
    },
    {
      title: "Code Integration",
      description:
        "Integrate backend and frontend code, ensuring all components are production-ready.",
    },
    {
      title: "CI/CD Pipeline Configuration",
      description:
        "Set up automated pipelines for continuous integration and deployment.",
    },
    {
      title: "Security & Compliance Checks",
      description:
        "Apply encryption, API security, and industry compliance standards for a safe deployment.",
    },
    {
      title: "Deployment & Monitoring",
      description:
        "Deploy the application and set up real-time monitoring and alerts.",
    },
    {
      title: "Post-Deployment Support",
      description:
        "Provide ongoing support, patching, performance tuning, and scaling.",
    },
  ];

  const sectionsData = [
    appDevelopmentSuccessData,
    appDevelopmentExpertiseData,
    appDevelopmentTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748954114/topappdevcompony_nbkx69.avif"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          { text: "Services", onClick: () => console.log("Services clicked") },
          { text: "Top App Development Company in India", onClick: null },
        ]}
        title="Top App Development Company in India"
        description="Empowering businesses with cutting-edge mobile app solutions. Our expert team delivers high-performance, user-centric apps tailored to your goals — helping you thrive in the competitive digital space."
        ctaText="Build Your App Today"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Top App Dev CTA clicked")}
      />

      <div className="">
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content - 70% */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            {/* Expertise Section */}
            <DynamicExpertiseSection {...appDevelopmentExpertiseData} />

            {/* Success Section */}
            <DynamicDevelopmentSuccess {...appDevelopmentSuccessData} />

            <MultiPlatformHero
              title="Mobile App Development Services"
              description="Build high-performance mobile applications for iOS and Android with intuitive interfaces and seamless user experiences."
            />
          </div>

          {/* Right Sidebar - 30% */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with deployment?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("App Deployment CTA clicked")}
            />
          </div>
        </div>

        {/* Tech Stack Section */}
        <DynamicTechStack {...appDevelopmentTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="app-deployment-process"
          title="Our App Deployment Process"
          description="From setup to scale — our approach to reliable app deployment."
          processes={appDeploymentProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
