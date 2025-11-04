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
  chatbotDevelopmentExpertiseData,
  chatbotDevelopmentSuccessData,
  chatbotDevelopmentTechStackData,
} from "@/data/chatbot";

const page = () => {
  const chatbotProcesses = [
    {
      title: "Requirement Gathering & Use Case Identification",
      description:
        "Analyze business needs and identify use cases such as customer support, lead generation, or task automation.",
    },
    {
      title: "Conversation Flow Design",
      description:
        "Design intuitive and goal-oriented conversational flows using decision trees or intent-based structures.",
    },
    {
      title: "Natural Language Understanding (NLU) Integration",
      description:
        "Integrate NLU engines like Dialogflow, Rasa, or custom ML models to interpret user intent accurately.",
    },
    {
      title: "Chatbot Development & Training",
      description:
        "Build the chatbot using selected frameworks and train it with relevant datasets and test scenarios.",
    },
    {
      title: "Testing & Performance Optimization",
      description:
        "Conduct extensive testing for edge cases and fine-tune responses, fallback strategies, and NLP models.",
    },
    {
      title: "Deployment & Monitoring",
      description:
        "Deploy across web, mobile, or messaging platforms and implement analytics to monitor and improve performance.",
    },
  ];

  const sectionsData = [
    chatbotDevelopmentExpertiseData,
    chatbotDevelopmentSuccessData,
    chatbotDevelopmentTechStackData,
  ];

  return (
    <div className="min-h-screen">
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749104255/chatbot_jiqbmi.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Chatbot Development", path: null },
        ]}
        title="Custom Chatbot Development Services"
        description="Build smart conversational bots tailored for your business needs. From customer support to automation, our chatbots engage users, streamline operations, and deliver real-time assistance."
        ctaText="Explore Chatbot Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Chatbot Development CTA clicked")}
      />

      {/* Main Content Layout */}
      <div className="">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Primary Content */}
            <div className="lg:col-span-8">
              <DynamicExpertiseSection {...chatbotDevelopmentExpertiseData} />

              {/* Success Section */}
              <DynamicDevelopmentSuccess {...chatbotDevelopmentSuccessData} />

              <MultiPlatformHero
                title="Chatbot Services"
                description="Enhance customer engagement and support with intelligent chatbot solutions that provide instant, personalized, and scalable interactions."
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6">
                <DynamicTableOfContents
                  sections={sectionsData}
                  title="Quick Navigation"
                  ctaText="Ready to revolutionize your customer engagement with AI-powered bots?"
                  ctaButtonText="Get Chatbot Consultation"
                  onCtaClick={() =>
                    console.log("Chatbot Consultation CTA clicked")
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <DynamicTechStack {...chatbotDevelopmentTechStackData} />
      <IndustriesGrid />
      <DaynmicProcessTimeline
        id="chatbot-process"
        title="Our Chatbot Development Process"
        description="We follow a structured methodology to create intelligent, scalable, and personalized chatbot experiences across various platforms."
        processes={chatbotProcesses}
      />
      <BusinessCardsCarousel />
      <ClientTestimonials />
      <EnquirySection />
    </div>
  );
};

export default page;
