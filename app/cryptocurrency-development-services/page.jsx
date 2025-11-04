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
  cryptoDevelopmentExpertiseData,
  cryptoDevelopmentSuccessData,
  cryptoDevelopmentTechStackData,
} from "@/data/cryptoDevelopmentdata";
import Image from "next/image";
import Link from "next/link";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";
const page = () => {
  const cryptoProcesses = [
    {
      title: "Requirement Analysis",
      description:
        "Understand your goals and select the ideal blockchain and token standards for your cryptocurrency.",
    },
    {
      title: "Architecture Design",
      description:
        "Develop a secure and scalable architecture for your blockchain or token infrastructure.",
    },
    {
      title: "Development & Integration",
      description:
        "Implement smart contracts, consensus mechanisms, and blockchain integrations.",
    },
    {
      title: "Security Implementation",
      description:
        "Integrate robust security protocols such as cryptographic hashing, encryption, and KYC/AML if needed.",
    },
    {
      title: "Testing & Launch",
      description:
        "Conduct rigorous testing including testnet launches and bug fixes before mainnet deployment.",
    },
    {
      title: "Post-Launch Support",
      description:
        "Ongoing maintenance, upgrades, and community support to ensure smooth operation.",
    },
  ];

  const cryptoData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750689406/blockchain-development-services_cfphhj.png",
      alt: "Cryptocurrency and Token Development",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750689406/blockchain-development-services_cfphhj.png 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750689406/blockchain-development-services_cfphhj.png 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750689406/blockchain-development-services_cfphhj.png 1280w",
    },
    title: "Launch the Future of Digital Currency",
    description:
      "Build innovative cryptocurrencies, custom tokens, or blockchain ecosystems that power next-gen digital finance.",
    features: [
      {
        title: "Token Standards",
        desc: "ERC-20, BEP-20, TRC-20, and other popular blockchain standards supported.",
      },
      {
        title: "Smart Contracts",
        desc: "Automate transactions and governance with secure smart contracts.",
      },
      {
        title: "Security & Compliance",
        desc: "We follow strict security protocols and compliance standards for digital asset safety.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Us?",
      description:
        "From startups to enterprises, we deliver custom cryptocurrency solutions that are built to perform and scale with confidence.",
    },
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };

  const sectionsData = [
    cryptoDevelopmentSuccessData,
    cryptoDevelopmentTechStackData,
    cryptoDevelopmentExpertiseData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749035221/cryptodev_aedxua.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Cryptocurrency-development-services", path: null },
        ]}
        title="Cryptocurrency Development Services"
        description="We provide secure, scalable, and innovative cryptocurrency development solutions. From building new coins and tokens to integrating blockchain infrastructure, we help you bring your vision to life."
        ctaText="Start Your Crypto Project"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Cryptocurrency Development CTA clicked")}
      />

      <DynamicWhySection data={cryptoData} imagePosition="left" />

      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...cryptoDevelopmentExpertiseData} />
            <DynamicDevelopmentSuccess {...cryptoDevelopmentSuccessData} />
            <MultiPlatformHero
              title="Cryptocurrency Development Services"
              description="Launch your own cryptocurrency with secure, scalable, and feature-rich blockchain development services."
            />
          </div>

          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Have a crypto idea?"
              ctaButtonText="Talk to Experts"
              onCtaClick={() => console.log("Contact clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...cryptoDevelopmentTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="cryptocurrency-development-process"
          title="Our Cryptocurrency Development Process"
          description="We follow an agile and secure development process to build custom blockchain and cryptocurrency solutions."
          processes={cryptoProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
