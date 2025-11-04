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
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";
import {
  blockchainExpertiseData,
  blockchainSuccessData,
  blockchainTechStackData,
} from "@/data/blockchainData";
import Link from "next/link";
import Image from "next/image";
import EnquirySection from "@/components/ui/EnquirySection";

const page = () => {
  const blockchainData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750685525/technology-hologram-infographics_1331082-631_rjhsxs",
      alt: "Enterprise Software Solutions",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750685525/technology-hologram-infographics_1331082-631_rjhsxs 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750685525/technology-hologram-infographics_1331082-631_rjhsxs 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750685525/technology-hologram-infographics_1331082-631_rjhsxs 1280w",
    },
    title: "Why Blockchain is the Future",
    description:
      "Blockchain is transforming the digital landscape with its unmatched potential to redefine trust, efficiency, and innovation. Its decentralized nature empowers industries to achieve unparalleled security and transparency.",
    features: [
      {
        title: "Enhanced Security",
        desc: "Immutable ledgers protect against data tampering, ensuring trust in every transaction.",
      },
      {
        title: "Decentralized Efficiency",
        desc: "Eliminates intermediaries, reducing costs and speeding up processes across industries.",
      },
      {
        title: "Transparency & Trust",
        desc: "Publicly verifiable records foster accountability in supply chains, finance, and more.",
      },
    ],

    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };

  const blockchainProcesses = [
    {
      title: "Requirement Analysis",
      description:
        "We assess your business needs and define the blockchain solution's scope and objectives.",
    },
    {
      title: "Architecture Design",
      description:
        "Our team designs a secure and scalable blockchain architecture tailored to your use case.",
    },
    {
      title: "Smart Contract Development",
      description:
        "We develop and audit smart contracts to ensure security and functionality.",
    },
    {
      title: "Testing & Deployment",
      description:
        "Rigorous testing on testnets and deployment on mainnets for flawless performance.",
    },
    {
      title: "Integration",
      description:
        "Seamless integration with existing systems and third-party services.",
    },
    {
      title: "Maintenance & Upgrades",
      description:
        "Ongoing support for blockchain networks, including upgrades and monitoring.",
    },
  ];

  const sectionsData = [
    blockchainExpertiseData,
    blockchainSuccessData,
    blockchainTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749025000/blockchainimage_e7nye0.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Blockchain-development-services", path: null },
        ]}
        title="Blockchain Development Services"
        description="We deliver cutting-edge blockchain solutions, from secure smart contracts to decentralized applications (DApps) and enterprise-grade platforms, ensuring transparency, security, and scalability for your business."
        ctaText="Start Your Blockchain Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Blockchain CTA clicked")}
      />

      <DynamicWhySection data={blockchainData} imagePosition="left" />

      <div className="">
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content - 70% */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            {/* Expertise Section */}
            <DynamicExpertiseSection {...blockchainExpertiseData} />

            {/* Success Section */}
            <DynamicDevelopmentSuccess {...blockchainSuccessData} />

            <MultiPlatformHero
              title="Blockchain Development Services"
              description="Leverage secure, decentralized blockchain solutions for your enterprise to enhance transparency and trust."
            />
          </div>

          {/* Right Sidebar - 30% */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Ready to build your blockchain solution?"
              ctaButtonText="Contact Us"
              onCtaClick={() => console.log("CTA clicked")}
            />
          </div>
        </div>

        {/* Tech Stack Section */}
        <DynamicTechStack {...blockchainTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="blockchain-development-process"
          title="Our Blockchain Development Process"
          description="A streamlined overview of our custom blockchain development process."
          processes={blockchainProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
