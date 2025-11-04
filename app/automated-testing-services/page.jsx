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
  automatedTestingExpertiseData,
  automatedTestingSuccessData,
  automatedTestingTechStackData,
} from "@/data/autotestData";

import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const automatedTestingProcesses = [
    {
      title: "Requirement Analysis",
      description:
        "Understand project requirements and define testing objectives to ensure comprehensive coverage.",
    },
    {
      title: "Test Strategy & Planning",
      description:
        "Develop a detailed test plan outlining tools, frameworks, and test scenarios.",
    },
    {
      title: "Test Automation Framework Design",
      description:
        "Build scalable and maintainable automation frameworks tailored to your application.",
    },
    {
      title: "Test Script Development",
      description:
        "Write robust automated test scripts to validate functionality, performance, and security.",
    },
    {
      title: "Test Execution & Reporting",
      description:
        "Run automated tests and generate detailed reports to identify defects and ensure quality.",
    },
    {
      title: "Continuous Integration & Maintenance",
      description:
        "Integrate automated tests into CI/CD pipelines and maintain scripts for ongoing reliability.",
    },
  ];

  const automatedTestingDate = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735895/autotesting_stdghv.jpg",
      alt: "Automated Testing Solutions",
      width: "1280",
      height: "Automated Testing",
      srcset:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735895/autotesting_stdghv.jpg 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735895/autotesting_stdghv.jpg 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750735895/autotesting_stdghv.jpg 1280w",
    },
    title: "Why We Are the Best Choice",
    description:
      "Our team leverages cutting-edge automation tools and expertise to deliver robust, efficient, and bug-free software solutions, ensuring your development process is seamless and reliable.",
    features: [
      {
        title: "Comprehensive Test Coverage",
        desc: "We ensure all aspects of your application are thoroughly tested for quality.",
      },
      {
        title: "Scalable Automation Frameworks",
        desc: "Our frameworks adapt to your project's needs, ensuring long-term reliability.",
      },
      {
        title: "Proven Expertise",
        desc: "Years of experience delivering successful automated testing solutions across industries.",
      },
      {
        title: "Seamless CI/CD Integration",
        desc: "We integrate testing into your development pipeline for continuous quality assurance.",
      },
    ],
    // "whyChooseUs": {
    //   {
    //     "title": null,
    //     "description": "Our team leverages cutting-edge automation tools and expertise to ensure your software is robust, efficient, and bug-free."
    //   }
    // },
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };

  const sectionsData = [
    automatedTestingExpertiseData,
    automatedTestingSuccessData,
    automatedTestingTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749040248/automatedhorizental_k18olu.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Automated Testing Services", path: null },
        ]}
        title="Automated Testing Services"
        description="Enhance your software quality with our advanced automated testing services, designed to deliver fast, reliable, and scalable testing solutions."
        ctaText="Start Your Testing Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Automated Testing CTA clicked")}
      />

      <DynamicWhySection data={automatedTestingDate} imagePosition="left" />

      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...automatedTestingExpertiseData} />

            <DynamicDevelopmentSuccess {...automatedTestingSuccessData} />

            <MultiPlatformHero
              title="Automated Testing Services"
              description="Enhance software quality and reduce time-to-market with reliable automated testing solutions tailored to your development workflow."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with automated testing?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Automated Testing CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...automatedTestingTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="automated-testing-process"
          title="Our Automated Testing Process"
          description="A strategic approach to delivering high-quality software through efficient and reliable automated testing."
          processes={automatedTestingProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
