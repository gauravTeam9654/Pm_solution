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
  smartContractExpertiseData,
  smartContractTechStackData,
  smartContractSuccessData,
} from "@/data/smartContract";

import Link from "next/link";
import Image from "next/image";

const SmartContractPage = () => {
  const smartContractProcesses = [
    {
      title: "Requirement Analysis",
      description:
        "We start by understanding your business logic and compliance needs.",
    },
    {
      title: "Smart Contract Architecture",
      description:
        "Design robust, modular, and upgradeable smart contract systems.",
    },
    {
      title: "Secure Development",
      description:
        "Implement using industry best practices with a focus on security and gas efficiency.",
    },
    {
      title: "Testing & Audit",
      description:
        "Run rigorous tests and third-party audits to eliminate vulnerabilities.",
    },
    {
      title: "Deployment on Blockchain",
      description:
        "Deploy smart contracts to Ethereum, Solana, Polygon, or other networks.",
    },
    {
      title: "Monitoring & Upgrades",
      description:
        "Monitor performance, provide maintenance, and enable safe upgrades.",
    },
  ];

  const sectionsData = [
    smartContractExpertiseData,
    smartContractTechStackData,
    smartContractSuccessData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749032419/smartcontract_jrfdql.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Smart-contracts-development-services", path: null },
        ]}
        title="Smart Contract Development Simplified"
        description="Launch secure, efficient, and future-ready smart contracts. From architecture to audit and deployment, our experts deliver blockchain solutions that power your business goals."
        ctaText="Get a Free Consultation"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Smart Contract CTA clicked")}
      />

      {/* Enhanced Section: About Smart Contracts & Why Choose Us */}
      <section className="py-16 bg-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Powering the Future with Smart Contracts
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Smart contracts are the backbone of decentralized applications,
              enabling secure, transparent, and automated transactions on the
              blockchain. They eliminate intermediaries, reduce costs, and
              ensure trust through immutable code.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <Image
                  src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749032419/smartcontract2_of0geq.avif"
                  alt="Enterprise Software Solutions"
                  className="w-full h-[100%] lg:h-[400px] object-cover"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  // sizes="(max-width: 1024px) 100vw, 800px"
                  srcSet="
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1749032419/smartcontract2_of0geq.avif 320w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1749032419/smartcontract2_of0geq.avif 640w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1749032419/smartcontract2_of0geq.avif 1280w"
                  width="1280"
                  height="800"
                  quality={75}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent rounded-xl"></div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6">
                Why Smart Contracts Are Essential
              </h3>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Smart contracts revolutionize industries by automating
                processes, ensuring security, and enabling trustless
                transactions. From decentralized finance (DeFi) to supply chain
                management, they provide unparalleled efficiency, transparency,
                and scalability for modern businesses.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start">
                  <svg
                    className="w-8 h-8 text-primary mr-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  <div>
                    <h4 className="font-semibold text-lg">Cost Efficiency</h4>
                    <p className="text-gray-600">
                      Eliminate intermediaries and reduce transaction costs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg
                    className="w-8 h-8 text-primary mr-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 11c0-2.76 2.24-5 5-5s5 2.24 5 5-2.24 5-5 5-5-2.24-5-5zm0 0c0-2.76 2.24-5 5-5s5 2.24 5 5-2.24 5-5 5-5-2.24-5-5z"
                    ></path>
                  </svg>
                  <div>
                    <h4 className="font-semibold text-lg">Transparency</h4>
                    <p className="text-gray-600">
                      Immutable code ensures trust and auditability.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg
                    className="w-8 h-8 text-primary mr-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  <div>
                    <h4 className="font-semibold text-lg">Automation</h4>
                    <p className="text-gray-600">
                      Streamline processes with self-executing agreements.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg
                    className="w-8 h-8 text-primary mr-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  <div>
                    <h4 className="font-semibold text-lg">Security</h4>
                    <p className="text-gray-600">
                      Leverage blockchain for tamper-proof execution.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className=" border-2 border-accent rounded-xl  p-8">
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6 text-center">
              Why We Are the Premier Choice for Smart Contract Development
            </h3>
            <p className="text-lg text-gray-700 mb-8 text-center max-w-3xl mx-auto">
              Our proven track record, deep technical expertise, and
              client-centric approach make us the trusted partner for building
              secure and scalable smart contracts tailored to your vision.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6  bg-white rounded-lg hover:bg-gray-100 transition-colors duration-300">
                <h4 className="font-semibold text-xl mb-2">
                  Industry-Leading Expertise
                </h4>
                <p className="text-gray-600">
                  Our blockchain developers are proficient in Ethereum, Solana,
                  Polygon, and more, delivering cutting-edge solutions.
                </p>
              </div>
              <div className="p-6 bg-white rounded-lg hover:bg-gray-100 transition-colors duration-300">
                <h4 className="font-semibold text-xl mb-2">
                  Uncompromising Security
                </h4>
                <p className="text-gray-600">
                  We follow rigorous security protocols and third-party audits
                  to ensure your contracts are vulnerability-free.
                </p>
              </div>
              <div className="p-6 bg-white rounded-lg hover:bg-gray-100 transition-colors duration-300">
                <h4 className="font-semibold text-xl mb-2">
                  Tailored Solutions
                </h4>
                <p className="text-gray-600">
                  We design smart contracts that align with your specific
                  business objectives and industry requirements.
                </p>
              </div>
              <div className="p-6 bg-white rounded-lg hover:bg-gray-100 transition-colors duration-300">
                <h4 className="font-semibold text-xl mb-2">
                  End-to-End Excellence
                </h4>
                <p className="text-gray-600">
                  From ideation to deployment and ongoing support, we provide
                  comprehensive services for seamless delivery.
                </p>
              </div>
              <div className="p-6 bg-white rounded-lg hover:bg-gray-100 transition-colors duration-300">
                <h4 className="font-semibold text-xl mb-2">Proven Success</h4>
                <p className="text-gray-600">
                  Our portfolio includes successful DeFi, NFT, and enterprise
                  blockchain projects trusted by global clients.
                </p>
              </div>
              <div className="p-6 bg-white rounded-lg hover:bg-gray-100 transition-colors duration-300">
                <h4 className="font-semibold text-xl mb-2">
                  Agile Collaboration
                </h4>
                <p className="text-gray-600">
                  We work closely with you, ensuring transparency and alignment
                  at every stage of development.
                </p>
              </div>
            </div>
            <div className="text-center mt-8">
              {/* <button
                className="bg-accent text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-dark transition-transform duration-300 transform hover:scale-105"
                onClick={() => console.log("Partner With Us clicked")}
              >
                Partner With Us Today
              </button> */}

              <Link
                href={"/contact-us"}
                className="bg-accent text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-dark transition-transform duration-300 transform hover:scale-105"
              >
                Partner With Us Today
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...smartContractExpertiseData} />

            <DynamicDevelopmentSuccess {...smartContractSuccessData} />

            <MultiPlatformHero
              title="Smart Contracts Development Services"
              description="Develop secure and reliable smart contracts for blockchain platforms to automate processes and ensure trustless transactions."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with smart contracts?"
              ctaButtonText="Talk to Experts"
              onCtaClick={() => console.log("Smart Contract CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...smartContractTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="smart-contract-process"
          title="Our Smart Contract Development Process"
          description="End-to-end smart contract development — secure, scalable, and seamless."
          processes={smartContractProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default SmartContractPage;
