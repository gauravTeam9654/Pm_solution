"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DynamicExpertiseSection from "@/components/ui/shared/DynamicExpertiseSection";
import DynamicTableOfContents from "@/components/ui/shared/DynamicTableOfContents";
import DynamicDevelopmentSuccess from "@/components/ui/shared/DynamicDevelopmentSuccess";
import DynamicTechStack from "@/components/ui/shared/DynamicTechStack";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";
import {
  arDevelopmentExpertiseData,
  arDevelopmentSuccessData,
  arDevelopmentTechStackData,
} from "@/data/ardevlmentdata";

const page = () => {
  const arDevelopmentProcesses = [
    {
      title: "AR Requirements Analysis",
      description:
        "Assess your business goals and define AR use cases to create immersive experiences tailored to your audience.",
    },
    {
      title: "AR Concept Design",
      description:
        "Design AR prototypes and concepts, focusing on user interaction, visual fidelity, and seamless integration with real-world environments.",
    },
    {
      title: "Technology Selection",
      description:
        "Choose the optimal AR platforms, SDKs, and tools, such as ARKit, ARCore, or Unity, to match your project needs.",
    },
    {
      title: "AR Content Development",
      description:
        "Develop high-quality 3D models, animations, and interactive elements to create engaging AR experiences.",
    },
    {
      title: "Testing & Optimization",
      description:
        "Test AR applications across devices to ensure performance, usability, and compatibility, optimizing for real-time rendering.",
    },
    {
      title: "Deployment & Support",
      description:
        "Deploy AR solutions to mobile, wearable, or web platforms, with ongoing support for updates and user feedback.",
    },
  ];

  const sectionsData = [
    arDevelopmentExpertiseData,
    arDevelopmentSuccessData,
    arDevelopmentTechStackData,
  ];

  return (
    <div className="min-h-screen">
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749106181/arapp_kfpg7s.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "AR Development Services", path: null },
        ]}
        title="AR Development Services"
        description="Transform your business with cutting-edge augmented reality solutions. Our expert team delivers immersive AR experiences tailored to your industry, from concept to deployment."
        ctaText="Explore AR Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("AR Development CTA clicked")}
      />

      {/* Main Content Layout */}
      <div className="">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Primary Content */}
            <div className="lg:col-span-8">
              <DynamicExpertiseSection {...arDevelopmentExpertiseData} />

              {/* Success Section */}
              <DynamicDevelopmentSuccess {...arDevelopmentSuccessData} />

              <MultiPlatformHero
                title="AR Development Services"
                description="Create immersive and interactive augmented reality experiences that elevate engagement, enhance training, and transform customer interaction."
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6">
                <DynamicTableOfContents
                  sections={sectionsData}
                  title="Quick Navigation"
                  ctaText="Ready to elevate your business with AR?"
                  ctaButtonText="Get AR Consultation"
                  onCtaClick={() => console.log("AR Development CTA clicked")}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <IndustriesGrid />

      <DynamicTechStack {...arDevelopmentTechStackData} />

      <DaynmicProcessTimeline
        id="ar-development-process"
        title="Our AR Development Methodology"
        description="A streamlined approach to delivering AR solutions that captivate users and align with your business objectives, from ideation to deployment."
        processes={arDevelopmentProcesses}
      />
      {/* <BusinessCardsCarousel /> */}
      <ClientTestimonials />
      <EnquirySection />
    </div>
  );
};

export default page;
