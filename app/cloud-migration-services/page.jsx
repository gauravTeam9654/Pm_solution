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
import Image from "next/image";
import Link from "next/link";
import {
  cloudMigrationServicesData,
  cloudMigrationTechStackData,
} from "@/data/cloudmigrationdata";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const cloudMigrationProcesses = [
    {
      title: "Assessment & Planning",
      description:
        "Evaluate current infrastructure and define a tailored cloud migration strategy.",
    },
    {
      title: "Architecture Design",
      description:
        "Design a scalable and secure cloud architecture aligned with business goals.",
    },
    {
      title: "Data Migration",
      description:
        "Securely transfer data to the cloud with minimal downtime and data integrity.",
    },
    {
      title: "Application Migration",
      description:
        "Migrate applications to the cloud, ensuring compatibility and performance.",
    },
    {
      title: "Testing & Validation",
      description:
        "Perform rigorous testing to verify functionality, performance, and security in the cloud.",
    },
    {
      title: "Optimization & Support",
      description:
        "Optimize cloud resources and provide ongoing support for seamless operations.",
    },
  ];

  const cloudmigrationData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750737105/cloudmigration_q9kia5.avif",
      alt: "Cloud Migration Solutions",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750737105/cloudmigration_q9kia5.avif 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750737105/cloudmigration_q9kia5.avif 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750737105/cloudmigration_q9kia5.avif 1280w",
    },
    title: "Why We Are the Best Choice for Cloud Migration",
    description:
      "Our experienced team leverages industry-leading tools and strategies to ensure a smooth, secure, and efficient cloud migration.",
    features: [
      {
        title: "Tailored Migration Strategies",
        desc: "Customized plans to meet your specific business and technical needs.",
      },
      {
        title: "Minimal Downtime",
        desc: "Efficient migration processes to ensure business continuity.",
      },
      {
        title: "Proven Expertise",
        desc: "Extensive experience in successful cloud migrations across industries.",
      },
      {
        title: "Security & Compliance",
        desc: "Ensure secure migrations compliant with industry standards like GDPR and HIPAA.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Us?",
      description:
        "Our experienced team leverages industry-leading tools and strategies to ensure a smooth, secure, and efficient cloud migration.",
    },
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };
  const sectionsData = [
    cloudMigrationServicesData,
    cloudMigrationTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749099982/cloud-migration-services_d1x9xq.jpg"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Cloud Migration Services", path: null },
        ]}
        title="Cloud Migration Services"
        description="Seamlessly transition to the cloud with our expert cloud migration services, ensuring scalability, security, and minimal disruption."
        ctaText="Start Your Cloud Migration Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Cloud Migration CTA clicked")}
      />

      <DynamicWhySection data={cloudmigrationData} imagePosition="left" />
      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...cloudMigrationServicesData} />

            <MultiPlatformHero
              title="Cloud Migration Services"
              description="Seamlessly transition your infrastructure to the cloud with minimal downtime, enhanced scalability, and optimized performance."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with cloud migration?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Cloud Migration CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...cloudMigrationTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="cloud-migration-process"
          title="Our Cloud Migration Process"
          description="A strategic approach to ensuring a seamless and secure transition to the cloud."
          processes={cloudMigrationProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
