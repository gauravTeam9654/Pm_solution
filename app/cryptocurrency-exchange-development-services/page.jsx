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
import {
  cryptoExchangeExpertiseData,
  cryptoExchangeSuccessData,
  cryptoExchangeTechStackData,
} from "@/data/cryptoExchangedata";
import Link from "next/link";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const cryptoProcesses = [
    {
      title: "Requirement Analysis",
      description:
        "Understand your goals and select the ideal blockchain and token standards for your cryptocurrency exchange.",
    },
    {
      title: "Architecture Design",
      description:
        "Develop a secure and scalable architecture for your exchange platform.",
    },
    {
      title: "Development & Integration",
      description:
        "Implement trading engines, wallets, KYC/AML, and liquidity integrations.",
    },
    {
      title: "Security Implementation",
      description:
        "Integrate robust security protocols such as encryption, 2FA, anti-fraud mechanisms, and more.",
    },
    {
      title: "Testing & Launch",
      description:
        "Conduct rigorous testing including security audits and beta testing before full deployment.",
    },
    {
      title: "Post-Launch Support",
      description:
        "Ongoing maintenance, upgrades, and customer support to ensure smooth operations.",
    },
  ];

  const cryptoExchangeData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750738545/cryptowalletdev_lvur5a.jpg",
      alt: "Cryptocurrency Exchange Platform Development",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750738545/cryptowalletdev_lvur5a.jpg 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750738545/cryptowalletdev_lvur5a.jpg 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750738545/cryptowalletdev_lvur5a.jpg 1280w",
    },
    title: "Launch Your Own Cryptocurrency Exchange Platform",
    description:
      "Build secure, feature-rich cryptocurrency exchange platforms with real-time trading, wallet integration, and scalable infrastructure.",
    features: [
      {
        title: "Multiple Exchange Models",
        desc: "Centralized, decentralized, hybrid, and P2P exchange development supported.",
      },
      {
        title: "High Security Standards",
        desc: "DDoS protection, encrypted databases, and wallet security mechanisms included.",
      },
      {
        title: "Liquidity Solutions",
        desc: "Enable faster trades and better price matching with integrated liquidity modules.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Us?",
      description:
        "We provide reliable, scalable, and fully customized exchange development solutions to help you succeed in the crypto trading space.",
    },
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };
  const sectionsData = [
    cryptoExchangeExpertiseData,
    cryptoExchangeSuccessData,
    cryptoExchangeTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749035221/cryptodev_aedxua.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Cryptocurrency-exchange-development-services", path: null },
        ]}
        title="Cryptocurrency Exchange Development Services"
        description="We provide secure, scalable, and high-performance cryptocurrency exchange development solutions. From centralized and decentralized exchange platforms to liquidity integration, we help you launch your custom exchange."
        ctaText="Start Your Crypto Exchange Project"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() =>
          console.log("Cryptocurrency Exchange Development CTA clicked")
        }
      />

      <DynamicWhySection data={cryptoExchangeData} imagePosition="left" />
      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...cryptoExchangeExpertiseData} />
            <DynamicDevelopmentSuccess {...cryptoExchangeSuccessData} />
            <MultiPlatformHero
              title="Cryptocurrency Exchange Development Services"
              description="Design and deploy robust cryptocurrency exchanges with real-time trading, high liquidity, and advanced security."
            />
          </div>

          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Have an exchange idea?"
              ctaButtonText="Talk to Experts"
              onCtaClick={() => console.log("Contact clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...cryptoExchangeTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="cryptocurrency-exchange-development-process"
          title="Our Cryptocurrency Exchange Development Process"
          description="We follow a secure and agile development process to deliver powerful and scalable crypto exchange platforms."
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
