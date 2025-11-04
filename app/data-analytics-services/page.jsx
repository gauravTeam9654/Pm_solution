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
import Link from "next/link";
import Image from "next/image";

import {
  dataAnalyticsServicesData,
  dataAnalyticsSuccessData,
  dataAnalyticsTechStackData,
} from "@/data/dataAnalyticdata";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";
const page = () => {
  const dataAnalyticsProcesses = [
    {
      title: "Data Collection",
      description:
        "Gather data from diverse sources to ensure comprehensive analysis.",
    },
    {
      title: "Data Cleaning",
      description:
        "Process and clean data to remove inconsistencies and ensure accuracy.",
    },
    {
      title: "Data Analysis",
      description:
        "Apply advanced analytics techniques to uncover actionable insights.",
    },
    {
      title: "Data Visualization",
      description:
        "Create intuitive visualizations to communicate insights effectively.",
    },
    {
      title: "Predictive Modeling",
      description:
        "Develop models to forecast trends and support strategic decisions.",
    },
    {
      title: "Continuous Optimization",
      description:
        "Iterate on analytics processes to improve accuracy and efficiency.",
    },
  ];

  const dataAnalyticData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749102255/dataanylicts_cyu3mx.avif",
      alt: "Data Analytics Solutions",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749102255/dataanylicts_cyu3mx.avif 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1749102255/dataanylicts_cyu3mx.avif 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1749102255/dataanylicts_cyu3mx.avif 1280w",
    },
    title: "Why Data Analytics Matters",
    description:
      "In today’s data-driven world, advanced analytics empowers businesses to uncover insights, optimize operations, and make informed decisions with confidence.",
    features: [
      {
        title: "Actionable Insights",
        desc: "Transform raw data into insights that drive strategic decisions.",
      },
      {
        title: "Operational Efficiency",
        desc: "Optimize processes by identifying inefficiencies through data analysis.",
      },
      {
        title: "Competitive Advantage",
        desc: "Leverage data to stay ahead of competitors with informed strategies.",
      },
      {
        title: "Customer Understanding",
        desc: "Gain deeper insights into customer behavior to enhance experiences.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Us?",
      description:
        "In today’s data-driven world, advanced analytics empowers businesses to uncover insights, optimize operations, and make informed decisions with confidence.",
    },
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };
  const sectionsData = [
    dataAnalyticsServicesData,
    dataAnalyticsSuccessData,
    dataAnalyticsTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749102255/dataanaylicts_gyzuq3.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Data Analytics Services", path: null },
        ]}
        title="Data Analytics Services"
        description="Unlock the power of your data with our comprehensive analytics services, delivering actionable insights to drive business growth."
        ctaText="Start Your Data Analytics Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Data Analytics CTA clicked")}
      />

      <DynamicWhySection data={dataAnalyticData} imagePosition="left" />
      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...dataAnalyticsServicesData} />

            <DynamicDevelopmentSuccess {...dataAnalyticsSuccessData} />

            <MultiPlatformHero
              title="Data Analytics Services"
              description="Unlock actionable insights and drive smarter decisions with our end-to-end data analytics solutions tailored to your business goals."
            />
          </div>

          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with data analytics?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Data Analytics CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...dataAnalyticsTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="data-analytics-process"
          title="Our Data Analytics Process"
          description="A strategic approach to transforming raw data into actionable insights."
          processes={dataAnalyticsProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
