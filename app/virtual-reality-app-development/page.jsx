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
  vrDevelopmentExpertiseData,
  vrDevelopmentSuccessData,
  vrDevelopmentTechStackData,
} from "@/data/vrdevelopmentdata";

const page = () => {
  const vrDevelopmentProcesses = [
    {
      title: "VR Requirements Analysis",
      description:
        "Assess your business objectives to identify immersive VR opportunities tailored to your industry and audience needs.",
    },
    {
      title: "Platform & Hardware Selection",
      description:
        "Select optimal VR platforms and hardware (e.g., Oculus, HTC Vive, Unity, Unreal Engine) to ensure compatibility and performance.",
    },
    {
      title: "VR Experience Design",
      description:
        "Design fully immersive VR environments, including 3D models, interactive elements, and user-centric interfaces.",
    },
    {
      title: "Content Development",
      description:
        "Develop high-quality 3D assets, animations, and interactive scenarios to create engaging VR experiences.",
    },
    {
      title: "Testing & Optimization",
      description:
        "Test VR applications across devices for performance, immersion, and user comfort, optimizing for smooth rendering and interaction.",
    },
    {
      title: "Deployment & Support",
      description:
        "Deploy VR solutions to target platforms with seamless integration and provide ongoing support for updates and scalability.",
    },
  ];

  const sectionsData = [
    vrDevelopmentExpertiseData,
    vrDevelopmentSuccessData,
    vrDevelopmentTechStackData,
  ];

  return (
    <div className="min-h-screen">
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749106180/vrappdep_mcm8m1.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Virtual Reality Development Services", path: null },
        ]}
        title="Virtual Reality Development Services"
        description="Transform your business with immersive virtual reality solutions. Our expert team delivers tailored VR experiences that captivate users and drive innovation across industries."
        ctaText="Explore VR Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("VR Development CTA clicked")}
      />

      {/* Main Content Layout */}
      <div className="">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Primary Content */}
            <div className="lg:col-span-8">
              <DynamicExpertiseSection {...vrDevelopmentExpertiseData} />

              {/* Success Section */}
              <DynamicDevelopmentSuccess {...vrDevelopmentSuccessData} />

              <MultiPlatformHero
                title="VR Development Services"
                description="Design and develop immersive virtual reality experiences that revolutionize training, simulation, entertainment, and user engagement."
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6">
                <DynamicTableOfContents
                  sections={sectionsData}
                  title="Quick Navigation"
                  ctaText="Ready to transform your business with VR?"
                  ctaButtonText="Get VR Consultation"
                  onCtaClick={() => console.log("VR Development CTA clicked")}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <IndustriesGrid />

      <DynamicTechStack {...vrDevelopmentTechStackData} />

      <DaynmicProcessTimeline
        id="vr-development-process"
        title="Our VR Development Methodology"
        description="A comprehensive approach to delivering virtual reality solutions that align with your business goals, from strategy and design to deployment and optimization."
        processes={vrDevelopmentProcesses}
      />
      {/* <BusinessCardsCarousel /> */}
      <ClientTestimonials />
      <EnquirySection />
    </div>
  );
};

export default page;
