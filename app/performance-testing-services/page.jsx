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
  performanceTestingExpertiseData,
  performanceTestingSuccessData,
  performanceTestingTechStackData,
} from "@/data/performancedata";

import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const performanceTestingProcesses = [
    {
      title: "Performance Requirements Analysis",
      description:
        "Identify performance goals and define key metrics such as response time, throughput, and scalability.",
    },
    {
      title: "Test Planning & Strategy",
      description:
        "Develop a comprehensive test plan outlining tools, scenarios, and load conditions.",
    },
    {
      title: "Test Environment Setup",
      description:
        "Configure realistic test environments to simulate production-like conditions.",
    },
    {
      title: "Load & Stress Testing",
      description:
        "Execute tests to evaluate system performance under varying loads and stress conditions.",
    },
    {
      title: "Performance Analysis & Reporting",
      description:
        "Analyze test results to identify bottlenecks and provide actionable insights.",
    },
    {
      title: "Optimization Recommendations",
      description:
        "Deliver detailed recommendations to improve system performance and reliability.",
    },
  ];

  const performData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1751020570/3515462_fnud1p.avif",
      alt: "Performance Testing Solutions",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1751020570/3515462_fnud1p.avif 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1751020570/3515462_fnud1p.avif 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1751020570/3515462_fnud1p.avif 1280w",
    },
    title: "Why We Are the Best Choice for Performance Testing",
    description:
      "Our expert team uses advanced tools and methodologies to ensure your application performs flawlessly under any condition.",
    features: [
      {
        title: "Comprehensive Testing",
        desc: "We test for speed, scalability, and stability across diverse scenarios.",
      },
      {
        title: "Advanced Tools & Techniques",
        desc: "Leveraging industry-leading tools for accurate and reliable results.",
      },
      {
        title: "Proven Expertise",
        desc: "Extensive experience delivering performance testing solutions across industries.",
      },
      {
        title: "Actionable Insights",
        desc: "Detailed reports and recommendations to optimize your application's performance.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Us?",
      description:
        "Our expert team uses advanced tools and methodologies to ensure your application performs flawlessly under any condition.",
    },
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };

  const sectionsData = [
    performanceTestingExpertiseData,
    performanceTestingSuccessData,
    performanceTestingTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749040135/perfomacetesting1_rdhlue.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Performance Testing Services", path: null },
        ]}
        title="Performance Testing Services"
        description="Optimize your application's speed, scalability, and reliability with our comprehensive performance testing services tailored to your business needs."
        ctaText="Start Your Performance Testing Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Performance Testing CTA clicked")}
      />

      <DynamicWhySection data={performData} imagePosition="left" />
      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...performanceTestingExpertiseData} />

            <DynamicDevelopmentSuccess {...performanceTestingSuccessData} />

            <MultiPlatformHero
              title="Performance Testing Services"
              description="Identify bottlenecks and ensure your applications perform reliably under load with expert performance testing and analysis."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with performance testing?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Performance Testing CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...performanceTestingTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="performance-testing-process"
          title="Our Performance Testing Process"
          description="A strategic approach to ensuring your application delivers optimal performance under any condition."
          processes={performanceTestingProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
