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
  dexDevelopmentExpertiseData,
  dexDevelopmentSuccessData,
  dexDevelopmentTechStackData,
} from "@/data/decentrlizedapp";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const dexDeploymentProcesses = [
    {
      title: "Blockchain Environment Setup",
      description:
        "Configure secure blockchain nodes, wallets, and AMM/order-book environments for DEX deployment.",
    },
    {
      title: "Smart Contract Integration",
      description:
        "Integrate and test smart contracts for trading, liquidity pools, and governance logic.",
    },
    {
      title: "CI/CD for DEX",
      description:
        "Implement automated pipelines for continuous integration and deployment tailored for DEX environments.",
    },
    {
      title: "Security & Audit Checks",
      description:
        "Perform rigorous audits on smart contracts and apply encryption for secure trading operations.",
    },
    {
      title: "Decentralized DEX Deployment",
      description:
        "Deploy DEX platforms on blockchain networks with real-time trade and liquidity monitoring.",
    },
    {
      title: "Post-Deployment Scaling",
      description:
        "Provide ongoing support, gas optimization, and scaling for high-volume trading on DEX.",
    },
  ];

  const dexData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686477/dex1_d9ldd3.jpg",
      alt: "Scalable Blockchain DEX Development",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686477/dex1_d9ldd3.jpg 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686477/dex1_d9ldd3.jpg 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686477/dex1_d9ldd3.jpg 1280w",
    },
    title: "Scalable Blockchain DEX Development",
    description:
      "We build decentralized exchanges using advanced blockchain technologies, ensuring security, liquidity, and scalability. Whether you're creating an AMM-based DEX, order-book platform, or cross-chain trading solution, our services are tailored for the Web3 trading ecosystem.",
    features: [
      {
        title: "Smart Contract Development",
        desc: "Develop secure, audited smart contracts for trading and liquidity pools using Solidity or Rust.",
      },
      {
        title: "Liquidity Pool Architecture",
        desc: "Design AMM-based liquidity pools or order-book systems with decentralized storage (IPFS) for optimal performance.",
      },
      {
        title: "Web3 Integration",
        desc: "Integrate with wallets (MetaMask, Phantom) and blockchain APIs for seamless trading experiences.",
      },
    ],
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };

  const sectionsData = [
    dexDevelopmentExpertiseData,
    dexDevelopmentSuccessData,
    dexDevelopmentTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749031158/dex_nesykn.jpg"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          { text: "Services", onClick: () => console.log("Services clicked") },
          { text: "DEX Development", onClick: null },
        ]}
        title="Decentralized Exchange Development Simplified"
        description="Launch your DEX with confidence. From AMM and order-book smart contracts to cross-chain trading, our team delivers secure, scalable, and user-friendly decentralized exchange solutions."
        ctaText="Launch Your DEX Now"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("DEX Development CTA clicked")}
      />

      <DynamicWhySection data={dexData} imagePosition="left" />
      <div className="flex gap-4 py-4 container mx-auto lg:py-16">
        {/* Left Content - 70% */}
        <div className="w-full lg:w-3/5 xl:w-7/10">
          {/* Expertise Section */}
          <DynamicExpertiseSection {...dexDevelopmentExpertiseData} />

          {/* Success Section */}
          <DynamicDevelopmentSuccess {...dexDevelopmentSuccessData} />

          <MultiPlatformHero
            title="Decentralized Exchange Development Services"
            description="Build secure and efficient decentralized exchanges for seamless cryptocurrency trading without intermediaries."
          />
        </div>

        {/* Right Sidebar - 30% */}
        <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
          <DynamicTableOfContents
            sections={sectionsData}
            title="Navigation"
            ctaText="Need help with DEX deployment?"
            ctaButtonText="Talk to Us"
            onCtaClick={() => console.log("DEX Deployment CTA clicked")}
          />
        </div>
      </div>

      <div className="">
        {/* Tech Stack Section */}
        <DynamicTechStack {...dexDevelopmentTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="dex-deployment-process"
          title="Our DEX Deployment Process"
          description="From blockchain setup to scalable DEX deployment — our approach to reliable decentralized exchange delivery."
          processes={dexDeploymentProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
