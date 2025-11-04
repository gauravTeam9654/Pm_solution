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
  cryptoPaymentGatewayExpertiseData,
  cryptoPaymentGatewayTechStackData,
  cryptoPaymentGatewaySuccessData,
} from "@/data/cryptoPaymentGatewaydata";
import Image from "next/image";
import Link from "next/link";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const cryptoProcesses = [
    {
      title: "Requirement Analysis",
      description:
        "Understanding your business model and payment needs to define key crypto payment functionalities.",
    },
    {
      title: "Architecture Design",
      description:
        "Designing a secure and scalable crypto payment system architecture tailored to your platform.",
    },
    {
      title: "Wallet & API Integration",
      description:
        "Seamless integration of crypto wallets and APIs for real-time transactions and tracking.",
    },
    {
      title: "Security Implementation",
      description:
        "Implementing encryption, KYC/AML, and fraud prevention measures for full compliance and safety.",
    },
    {
      title: "Deployment & Testing",
      description:
        "End-to-end testing and deployment across environments for seamless payment flow.",
    },
    {
      title: "Maintenance & Support",
      description:
        "Ongoing support, upgrades, and monitoring to ensure robust crypto payment operations.",
    },
  ];

  const cryptoPaymentData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750689352/bitcoin-button-interface-displaying-payment-system-currencies_1313853-178337_jqzusg.jpg",
      alt: "Crypto Payment Solutions",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750689352/bitcoin-button-interface-displaying-payment-system-currencies_1313853-178337_jqzusg.jpg 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750689352/bitcoin-button-interface-displaying-payment-system-currencies_1313853-178337_jqzusg.jpg 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750689352/bitcoin-button-interface-displaying-payment-system-currencies_1313853-178337_jqzusg.jpg 1280w",
    },
    title: "The Future of Payments is Crypto",
    description:
      "Crypto payment gateways offer real-time, borderless, and secure transactions. Empower your business with the ability to accept digital currencies and stay ahead in the financial revolution.",
    features: [
      {
        title: "Faster Transactions",
        desc: "Settle payments globally within seconds using blockchain-backed networks.",
      },
      {
        title: "Lower Fees",
        desc: "Reduce transaction costs by eliminating intermediaries and traditional banking charges.",
      },
      {
        title: "Secure & Private",
        desc: "Ensure data integrity and transaction privacy through end-to-end encryption.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Us?",
      description:
        "We develop custom crypto payment solutions that integrate seamlessly with your business operations. From crypto wallets to real-time payment tracking, we help you scale securely and efficiently.",
    },
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };

  const sectionsData = [
    cryptoPaymentGatewayExpertiseData,
    cryptoPaymentGatewayTechStackData,
    cryptoPaymentGatewaySuccessData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749034246/cryptopaymenfuture_ccpbgq.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Crypto-payment-gateway-development-services", path: null },
        ]}
        title="Crypto Payment Gateway Development Services"
        description="We build secure, scalable crypto payment gateways that empower your business to accept digital currencies globally. Enable instant, transparent, and cost-effective transactions across your platforms."
        ctaText="Start Accepting Crypto Payments"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Crypto CTA clicked")}
      />

      <DynamicWhySection data={cryptoPaymentData} imagePosition="left" />
      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...cryptoPaymentGatewayExpertiseData} />
            <DynamicDevelopmentSuccess {...cryptoPaymentGatewaySuccessData} />
            <MultiPlatformHero
              title="Crypto Payment Gateway Development Services"
              description="Enable secure and instant cryptocurrency transactions with custom crypto payment gateway solutions."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Want to launch your crypto payment gateway?"
              ctaButtonText="Contact Us"
              onCtaClick={() => console.log("CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...cryptoPaymentGatewayTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="crypto-payment-gateway-process"
          title="Our Crypto Payment Gateway Development Process"
          description="Here’s how we create secure and scalable crypto payment solutions."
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
