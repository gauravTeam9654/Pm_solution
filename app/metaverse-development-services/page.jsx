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
  mrDevelopmentExpertiseData,
  mrDevelopmentSuccessData,
  mrDevelopmentTechStackData,
} from "@/data/mrdevdata";

const page = () => {
  const mrDevelopmentProcesses = [
    {
      title: "MR Requirements Analysis",
      description:
        "Assess your business objectives to identify high-impact MR opportunities tailored to your industry and user needs.",
    },
    {
      title: "Platform & Hardware Selection",
      description:
        "Select optimal MR platforms and hardware (e.g., HoloLens, Magic Leap, Unity) to ensure compatibility and performance.",
    },
    {
      title: "MR Experience Design",
      description:
        "Design immersive MR experiences, blending AR and VR elements with interactive 3D environments and user interfaces.",
    },
    {
      title: "Content Development",
      description:
        "Develop high-quality 3D models, animations, and spatial interactions to create engaging MR applications.",
    },
    {
      title: "Testing & Optimization",
      description:
        "Test MR solutions across devices for performance, immersion, and usability, optimizing for real-time rendering and comfort.",
    },
    {
      title: "Deployment & Support",
      description:
        "Deploy MR solutions to target platforms with seamless integration and provide ongoing support for updates and scalability.",
    },
  ];

  const sectionsData = [
    mrDevelopmentExpertiseData,
    mrDevelopmentSuccessData,
    mrDevelopmentTechStackData,
  ];

  return (
    <div className="min-h-screen">
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749106181/mixdreality_fec2fe.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Mixed Reality Development Services", path: null },
        ]}
        title="Mixed Reality Development Services"
        description="Transform your business with immersive mixed reality solutions. Our expert team delivers tailored MR experiences that blend the physical and digital worlds to drive innovation and engagement."
        ctaText="Explore MR Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("MR Development CTA clicked")}
      />

      {/* Main Content Layout */}
      <div className="">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Primary Content */}
            <div className="lg:col-span-8">
              <DynamicExpertiseSection {...mrDevelopmentExpertiseData} />

              {/* Success Section */}
              <DynamicDevelopmentSuccess {...mrDevelopmentSuccessData} />

              <MultiPlatformHero
                title="Mixed Reality Development Services"
                description="Bridge the physical and digital worlds with cutting-edge mixed reality solutions that enable interactive, immersive, and intelligent user experiences."
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6">
                <DynamicTableOfContents
                  sections={sectionsData}
                  title="Quick Navigation"
                  ctaText="Ready to transform your business with MR?"
                  ctaButtonText="Get MR Consultation"
                  onCtaClick={() => console.log("MR Development CTA clicked")}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <IndustriesGrid />

      <DynamicTechStack {...mrDevelopmentTechStackData} />

      <DaynmicProcessTimeline
        id="mr-development-process"
        title="Our MR Development Methodology"
        description="A comprehensive approach to delivering mixed reality solutions that align with your business goals, from strategy and design to deployment and optimization."
        processes={mrDevelopmentProcesses}
      />
      {/* <BusinessCardsCarousel /> */}
      <ClientTestimonials />
      <EnquirySection />
    </div>
  );
};

export default page;
