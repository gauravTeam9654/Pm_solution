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
  cryptoWalletSuccessData,
  cryptoWalletTechStackData,
  cryptoWalletExpertiseData,
} from "@/data/cryptoWalletdata";

import Link from "next/link";
import Image from "next/image";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const walletProcesses = [
    {
      title: "Requirement Gathering",
      description:
        "Identify business needs and define user roles, supported currencies, and wallet functionalities.",
    },
    {
      title: "Wallet Architecture Planning",
      description:
        "Design a scalable and secure architecture tailored for multi-currency wallets.",
    },
    {
      title: "Blockchain & Wallet Integration",
      description:
        "Integrate with leading blockchain networks and APIs for real-time wallet operations.",
    },
    {
      title: "Security Features Implementation",
      description:
        "Add private key encryption, biometric access, 2FA, and fraud prevention mechanisms.",
    },
    {
      title: "Testing & Deployment",
      description:
        "Comprehensive testing across devices and OS before seamless deployment.",
    },
    {
      title: "Support & Maintenance",
      description:
        "Ongoing monitoring, feature updates, and technical support post-deployment.",
    },
  ];

  const cryptoWalletData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750738544/cryptoexchnage_n45ulx.avif",
      alt: "Cryptocurrency Wallet Solutions",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750738544/cryptoexchnage_n45ulx.avif 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750738544/cryptoexchnage_n45ulx.avif 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750738544/cryptoexchnage_n45ulx.avif 1280w",
    },
    title: "The Future of Finance is Decentralized",
    description:
      "Cryptocurrency wallets empower users to securely manage digital assets, perform transactions, and maintain control of their keys and privacy.",
    features: [
      {
        title: "Full Asset Control",
        desc: "Users retain full control over their private keys and digital assets.",
      },
      {
        title: "Cross-Platform Sync",
        desc: "Seamless experience across web, mobile, and desktop applications.",
      },
      {
        title: "Enterprise-Grade Security",
        desc: "AES encryption, biometric access, and 2FA for top-tier wallet safety.",
      },
    ],
    whyChooseUs: {
      title: "Why Build With Us?",
      description:
        "We specialize in building reliable, scalable, and user-friendly crypto wallets that can support a range of assets, blockchain networks, and business needs.",
    },
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };
  const sectionsData = [
    cryptoWalletSuccessData,
    cryptoWalletTechStackData,
    cryptoWalletExpertiseData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749032964/blockcahinconsulting_v5mi7a.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Cryptocurrency Wallet Development", path: null },
        ]}
        title="Cryptocurrency Wallet Development Services"
        description="We build secure, feature-rich crypto wallets that help businesses and individuals manage digital assets seamlessly. Enable real-time transfers, track balances, and safeguard user data with advanced security features."
        ctaText="Build Your Crypto Wallet"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Crypto Wallet CTA clicked")}
      />

      <DynamicWhySection data={cryptoWalletData} imagePosition="left" />
      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...cryptoWalletExpertiseData} />
            <DynamicDevelopmentSuccess {...cryptoWalletSuccessData} />
            <MultiPlatformHero
              title="Cryptocurrency Wallet Development Services"
              description="Develop secure and user-friendly cryptocurrency wallets with multi-currency and multi-platform support."
            />
          </div>

          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Want to build your crypto wallet?"
              ctaButtonText="Contact Us"
              onCtaClick={() => console.log("CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...cryptoWalletTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="cryptocurrency-wallet-development-process"
          title="Our Cryptocurrency Wallet Development Process"
          description="We follow a robust process to develop secure, scalable, and user-centric crypto wallets."
          processes={walletProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
