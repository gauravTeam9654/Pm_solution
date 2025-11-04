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
  blockchainConsultingExpertiseData,
  blockchainConsultingSuccessData,
  blockchainConsultingTechStackData,
} from "@/data/blogChainconsultingData";
import Image from "next/image";

const page = () => {
  const blockchainProcesses = [
    {
      title: "Blockchain Strategy Analysis",
      description:
        "We assess your business goals and audience to define the scope and objectives of your blockchain consulting strategy.",
    },
    {
      title: "Blockchain Architecture Design",
      description:
        "Our team designs a scalable and secure blockchain architecture tailored to your brand's goals.",
    },
    {
      title: "Smart Contract Development & Optimization",
      description:
        "We develop and optimize high-quality smart contracts to ensure performance and security.",
    },
    {
      title: "Testing & Deployment",
      description:
        "Rigorous testing of blockchain performance metrics and deployment across platforms for maximum reliability.",
    },
    {
      title: "Integration",
      description:
        "Seamless integration with existing systems and blockchain platforms.",
    },
    {
      title: "Maintenance & Updates",
      description:
        "Ongoing support for blockchain updates, performance monitoring, and security optimization.",
    },
  ];

  const sectionsData = [
    blockchainConsultingExpertiseData,
    blockchainConsultingSuccessData,
    blockchainConsultingTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749032964/blockcahinconsulting_v5mi7a.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Blockchain-consulting-services", path: null },
        ]}
        title="Blockchain Consulting Services"
        description="We deliver strategic blockchain consulting solutions, from strategy and smart contract development to security optimization and platform integration, ensuring your brand's trust and transparency."
        ctaText="Start Your Blockchain Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Blockchain CTA clicked")}
      />

      <section className="py-8 bg-subtle ">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-8">
          <div className="lg:w-1/2">
            <Image
              src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686857/blockchainconsulting_b9e3lo.jpg"
              alt="Enterprise Software Solutions"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              srcSet="
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686857/blockchainconsulting_b9e3lo.jpg 320w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686857/blockchainconsulting_b9e3lo.jpg 640w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686857/blockchainconsulting_b9e3lo.jpg 1280w"
              width="1280"
              height="800"
              quality={75}
            />
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-4xl font-extrabold text-bodymb-6 leading-tight">
              Why Blockchain is Essential
            </h2>
            <p className="text-lg text-muted my-4">
              Blockchain is a powerful technology to build trust, enhance
              transparency, and secure transactions.
            </p>
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <svg
                  className="w-6 h-6 text-accent"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                </svg>
                <div>
                  <h3 className="text-xl font-semibold text-body">
                    Enhance Security
                  </h3>
                  <p className="text-muted">
                    Decentralized and encrypted blockchain solutions ensure
                    secure transactions and data integrity.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <svg
                  className="w-6 h-6 text-accent"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                </svg>
                <div>
                  <h3 className="text-xl font-semibold text-body">
                    Build Trust
                  </h3>
                  <p className="text-muted">
                    Transparent blockchain solutions foster trust and long-term
                    relationships with stakeholders.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <svg
                  className="w-6 h-6 text-accent"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                </svg>
                <div>
                  <h3 className="text-xl font-semibold text-body">
                    Streamline Operations
                  </h3>
                  <p className="text-muted">
                    Efficient, automated blockchain processes position your
                    business as an industry innovator.
                  </p>
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-body mb-4">
              Why Choose Us?
            </h3>
            <p className="text-lg text-muted mb-8">
              Our team of blockchain experts delivers tailored strategies with a
              proven track record of creating secure, scalable solutions. We
              combine industry insights with cutting-edge tools to elevate your
              business’s efficiency.
            </p>
            <button
              className="bg-accent text-white px-8 py-3 rounded-full transition-all duration-300 shadow-lg"
              onClick={() => console.log("Get Started with Blockchain clicked")}
            >
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      <div className="">
        <div className="flex gap-4 py-4 container mx-auto">
          <div className="w-full lg:w-3/5 xl:w-7/10">
            {/* Expertise Section */}
            <DynamicExpertiseSection {...blockchainConsultingExpertiseData} />

            <DynamicDevelopmentSuccess {...blockchainConsultingSuccessData} />

            <MultiPlatformHero
              title="Blockchain Consulting Services"
              description="Get expert guidance to navigate blockchain technology, from strategy and architecture to implementation and optimization."
            />
          </div>

          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Ready to build your blockchain strategy?"
              ctaButtonText="Contact Us"
              onCtaClick={() => console.log("CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...blockchainConsultingTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="blockchain-consulting-process"
          title="Our Blockchain Consulting Process"
          description="A streamlined overview of our custom blockchain consulting process."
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
