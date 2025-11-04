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
  defiDevelopmentExpertiseData,
  defiDevelopmentSuccessData,
  defiDevelopmentTechStackData,
} from "@/data/defidata";
import Image from "next/image";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const defiDeploymentProcesses = [
    {
      title: "DeFi Protocol Setup",
      description:
        "Configure secure blockchain nodes, wallets, and DeFi protocol environments for decentralized finance solutions.",
    },
    {
      title: "Smart Contract Integration",
      description:
        "Integrate and test smart contracts to ensure secure and functional DeFi logic for lending, swapping, or staking.",
    },
    {
      title: "CI/CD for DeFi Protocols",
      description:
        "Set up automated pipelines for continuous integration and deployment tailored for DeFi environments.",
    },
    {
      title: "Security & Audit Checks",
      description:
        "Conduct rigorous smart contract audits and apply encryption to ensure DeFi protocol compliance and security.",
    },
    {
      title: "DeFi Protocol Deployment",
      description:
        "Deploy DeFi protocols on blockchain networks with real-time monitoring for performance and reliability.",
    },
    {
      title: "Post-Deployment Scaling",
      description:
        "Provide ongoing support, gas optimization, and scaling solutions for DeFi protocols and liquidity pools.",
    },
  ];

  const defiData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686475/defiwork_fgkrkk.avif",
      alt: "Scalable DeFi Protocol Development",
      width: "1280",
      height: "720",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686475/defiwork_fgkrkk.avif 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686475/defiwork_fgkrkk.avif 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686475/defiwork_fgkrkk.avif 1280w",
    },
    title: "Scalable DeFi Protocol Development",
    description:
      "We build decentralized finance solutions using cutting-edge blockchain technologies, ensuring security, transparency, and scalability. Tailored for the DeFi ecosystem, our solutions power DEXs, lending platforms, and yield farming protocols.",
    features: [
      {
        title: "Smart Contract Development",
        desc: "Craft secure, audited smart contracts using Solidity or Rust, optimized for Ethereum, Polygon, or Solana.",
      },
      {
        title: "Decentralized Finance Architecture",
        desc: "Design DeFi protocols with decentralized storage (IPFS) and on-chain/off-chain hybrid models for optimal performance.",
      },
      {
        title: "Web3 Integration",
        desc: "Seamlessly integrate with wallets (MetaMask, WalletConnect) and DeFi APIs (Uniswap, Aave) for a smooth user experience.",
      },
    ],
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };

  const sectionsData = [
    defiDevelopmentExpertiseData,
    defiDevelopmentSuccessData,
    defiDevelopmentTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749029987/defi_hk8s6n.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Defi-development-services", path: null },
        ]}
        title="Decentralized Finance (DeFi) Development Simplified"
        description="Launch your DeFi protocol with confidence. From smart contract integration to secure blockchain deployment, our team delivers scalable, user-centric DeFi solutions to empower your Web3 financial vision."
        ctaText="Launch Your DeFi Protocol Now"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("DeFi Development CTA clicked")}
      />

      <DynamicWhySection data={defiData} imagePosition="left" />

      <div className="flex gap-4 py-4 container mx-auto lg:py-16">
        {/* Left Content - 70% */}
        <div className="w-full lg:w-3/5 xl:w-7/10">
          {/* Expertise Section */}
          <DynamicExpertiseSection {...defiDevelopmentExpertiseData} />
          {/* Success Section */}
          <DynamicDevelopmentSuccess {...defiDevelopmentSuccessData} />

          <MultiPlatformHero
            title="DeFi Development Services"
            description="Create decentralized finance platforms with robust smart contracts and scalable blockchain architecture."
          />
        </div>

        {/* Right Sidebar - 30% */}
        <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
          <DynamicTableOfContents
            sections={sectionsData}
            title="Navigation"
            ctaText="Need help with DeFi deployment?"
            ctaButtonText="Talk to Us"
            onCtaClick={() => console.log("DeFi Deployment CTA clicked")}
          />
        </div>
      </div>

      <div className="">
        {/* Tech Stack Section */}
        <DynamicTechStack {...defiDevelopmentTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="defi-deployment-process"
          title="Our DeFi Deployment Process"
          description="From blockchain setup to scalable DeFi protocol deployment — our approach to reliable DeFi delivery."
          processes={defiDeploymentProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
