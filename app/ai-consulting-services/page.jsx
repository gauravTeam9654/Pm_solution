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
  aiConsultingExpertiseData,
  aiConsultingSuccessData,
} from "@/data/aiConsultingdata";

const page = () => {
  const aiConsultingProcesses = [
    {
      title: "Business Needs Assessment",
      description:
        "Analyze your business objectives and identify high-impact AI opportunities tailored to your industry and goals.",
    },
    {
      title: "Data Strategy & Preparation",
      description:
        "Develop a robust data strategy, including data collection, cleaning, and preparation for AI model development.",
    },
    {
      title: "AI Solution Design",
      description:
        "Design custom AI solutions, including machine learning models, deep learning architectures, or generative AI systems.",
    },
    {
      title: "Model Development & Training",
      description:
        "Build and train AI models using cutting-edge techniques, ensuring alignment with your business requirements.",
    },
    {
      title: "Validation & Optimization",
      description:
        "Validate AI models with rigorous testing and optimize for performance, accuracy, and scalability.",
    },
    {
      title: "Deployment & Integration",
      description:
        "Deploy AI solutions into your existing systems with seamless integration, ensuring scalability and continuous improvement.",
    },
  ];

  const sectionsData = [aiConsultingExpertiseData, aiConsultingSuccessData];

  return (
    <div className="min-h-screen">
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749104255/aiconsulting_b3ohmg.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "AI Consulting Services", path: null },
        ]}
        title="AI Consulting Services"
        description="Unlock the potential of artificial intelligence with our expert consulting services. From strategy to deployment, we deliver tailored AI solutions to drive innovation and transform your business."
        ctaText="Explore AI Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("AI Consulting CTA clicked")}
      />

      {/* Main Content Layout */}
      <div className="">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Primary Content */}
            <div className="lg:col-span-8">
              <DynamicExpertiseSection {...aiConsultingExpertiseData} />

              {/* Success Section */}
              <DynamicDevelopmentSuccess {...aiConsultingSuccessData} />

              <MultiPlatformHero
                title="AI Consulting Services"
                description="Drive innovation and efficiency with expert AI consulting that helps you strategize, implement, and scale intelligent solutions tailored to your business."
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6">
                <DynamicTableOfContents
                  sections={sectionsData}
                  title="Quick Navigation"
                  ctaText="Ready to transform your business with AI?"
                  ctaButtonText="Get AI Consultation"
                  onCtaClick={() => console.log("AI Consulting CTA clicked")}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <DynamicTechStack {...aiConsultingTechStackData} /> */}
      <IndustriesGrid />
      <DaynmicProcessTimeline
        id="ai-consulting-process"
        title="Our AI Consulting Methodology"
        description="A comprehensive approach to delivering AI solutions that align with your business goals, from strategy and design to deployment and optimization."
        processes={aiConsultingProcesses}
      />
      <BusinessCardsCarousel />
      <ClientTestimonials />
      <EnquirySection />
    </div>
  );
};

export default page;
