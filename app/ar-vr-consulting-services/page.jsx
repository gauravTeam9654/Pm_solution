"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DynamicExpertiseSection from "@/components/ui/shared/DynamicExpertiseSection";
import DynamicTableOfContents from "@/components/ui/shared/DynamicTableOfContents";
import DynamicDevelopmentSuccess from "@/components/ui/shared/DynamicDevelopmentSuccess";
import DynamicTechStack from "@/components/ui/shared/DynamicTechStack";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import EnquirySection from "@/components/ui/EnquirySection";
import {
  arVrConsultingExpertiseData,
  arVrConsultingSuccessData,
} from "@/data/arVrConsultingdata";

const page = () => {
  const arVrConsultingProcesses = [
    {
      title: "Business Needs Assessment",
      description:
        "Evaluate your business objectives to identify high-impact AR/VR opportunities tailored to your industry and goals.",
    },
    {
      title: "Technology & Platform Analysis",
      description:
        "Analyze AR/VR platforms (e.g., ARKit, ARCore, Unity, Unreal Engine) to recommend the best tools for your use case.",
    },
    {
      title: "AR/VR Solution Design",
      description:
        "Design immersive AR/VR experiences, including 3D models, interactive environments, and user-centric interfaces.",
    },
    {
      title: "Prototyping & Development",
      description:
        "Build AR/VR prototypes and applications, focusing on seamless integration with hardware and software ecosystems.",
    },
    {
      title: "Testing & Optimization",
      description:
        "Test AR/VR solutions across devices to ensure performance, usability, and immersion, optimizing for real-time experiences.",
    },
    {
      title: "Deployment & Training",
      description:
        "Deploy AR/VR solutions with seamless integration and provide training to ensure effective adoption and scalability.",
    },
  ];

  const sectionsData = [arVrConsultingExpertiseData, arVrConsultingSuccessData];

  return (
    <div className="min-h-screen">
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749106202/consulting_calk1a.jpg"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "AR/VR Consulting Services", path: null },
        ]}
        title="AR/VR Consulting Services"
        description="Elevate your business with immersive augmented and virtual reality solutions. Our expert consulting services deliver tailored AR/VR strategies to drive innovation and engagement."
        ctaText="Explore AR/VR Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("AR/VR Consulting CTA clicked")}
        showTestimonial={false}
      />

      {/* Main Content Layout */}
      <div className="">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Primary Content */}
            <div className="lg:col-span-8">
              <DynamicExpertiseSection {...arVrConsultingExpertiseData} />

              {/* Success Section */}
              <DynamicDevelopmentSuccess {...arVrConsultingSuccessData} />

              <MultiPlatformHero
                title="AR/VR & Mixed Reality Consulting"
                description="Unlock immersive experiences with expert consulting in AR, VR, and Mixed Reality—designed to transform how you engage, train, and innovate."
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6">
                <DynamicTableOfContents
                  sections={sectionsData}
                  title="Quick Navigation"
                  ctaText="Ready to transform your business with AR/VR?"
                  ctaButtonText="Get AR/VR Consultation"
                  onCtaClick={() => console.log("AR/VR Consulting CTA clicked")}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <IndustriesGrid />

      {/* <DynamicTechStack {...arVrConsultingTechStackData} /> */}

      <DaynmicProcessTimeline
        id="ar-vr-consulting-process"
        title="Our AR/VR Consulting Methodology"
        description="A comprehensive approach to delivering AR/VR solutions that align with your business goals, from strategy and design to deployment and optimization."
        processes={arVrConsultingProcesses}
      />

      <EnquirySection />
      {/* <BusinessCardsCarousel /> */}
      {/* <ClientTestimonials /> */}
      {/* <FAQSection /> */}
    </div>
  );
};

export default page;
