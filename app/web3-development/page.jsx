"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import DynamicChainSolutions from "@/components/ui/shared/DynamicChainSolutions";

const web3Sections = [
  {
    title: "Web3 Platforms We Support",
    description:
      "We build and deploy Web3 applications across leading blockchain platforms tailored to your use case.",
    features: [
      "Ethereum (Smart Contracts, DeFi, NFTs)",
      "Polygon, Binance Smart Chain, and Arbitrum",
      "Solana, Polkadot, and Cosmos",
    ],
  },
  {
    title: "Web3 Use Cases",
    description:
      "Our Web3 solutions power decentralized applications for various industries.",
    features: [
      "Decentralized Finance (DeFi) protocols",
      "NFT ecosystems and marketplaces",
      "Web3 identity and decentralized social platforms",
    ],
  },
  {
    title: "Security & Compliance",
    description:
      "We ensure your Web3 applications are secure, compliant, and user-friendly.",
    features: [
      "Smart contract security audits",
      "Decentralized identity verification",
      "Regulatory compliance for Web3 apps",
    ],
  },
  {
    title: "Web3 Development & Integration",
    description:
      "We handle the full lifecycle of Web3 app development, from smart contracts to frontend integration.",
    features: [
      "Solidity, Vyper, and Rust smart contracts",
      "Frontend development with React and Next.js",
      "Web3.js, Ethers.js, and Viem integration",
    ],
  },
];

const Web3TechSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Technologies We Use for Web3 Development
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          We leverage cutting-edge tools and frameworks to deliver secure,
          scalable, and efficient Web3 applications for your blockchain
          projects.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Solidity, Vyper & Rust",
              description:
                "We use Solidity and Vyper for Ethereum-based Web3 apps and Rust for high-performance chains like Solana and Polkadot.",
            },
            {
              title: "Hardhat & Foundry",
              description:
                "Our team uses Hardhat and Foundry for streamlined smart contract development, testing, and deployment in Web3 ecosystems.",
            },
            {
              title: "Viem & Ethers.js",
              description:
                "We integrate Web3 apps with blockchains using Viem and Ethers.js for seamless and efficient user interactions.",
            },
            {
              title: "IPFS & Arweave",
              description:
                "We utilize IPFS and Arweave for decentralized storage, ensuring data permanence and accessibility in Web3 apps.",
            },
            {
              title: "Chainlink & The Graph",
              description:
                "Chainlink provides secure oracles, and The Graph enables efficient data indexing for Web3 applications.",
            },
            {
              title: "React & Next.js",
              description:
                "We build responsive and scalable Web3 frontends with React and Next.js, integrated with blockchain networks.",
            },
          ].map((tech, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {tech.title}
              </h3>
              <p className="text-gray-600">{tech.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const page = () => {
  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749191277/web3image_uxgoco.avif"
        breadcrumb={[
          { text: "Home", path: "" },
          {
            text: "Web3 Connect Tech",
            path: "/technologies",
          },
          { text: "Web3 Development", path: null },
        ]}
        title="Web3 Development Tech"
        description="Build secure, scalable, and decentralized Web3 applications tailored to your business needs using the latest blockchain technologies."
        ctaText="Get Started with Web3"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Web3 CTA clicked")}
        showTestimonial={false}
      />

      <Web3TechSection />

      <DynamicChainSolutions
        title="Web3 Capabilities"
        description="We offer comprehensive Web3 development, integration, and auditing services for a wide range of blockchain platforms and industries."
        heroImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750737983/group-people-with-padlock-padlock-with-padlock-padlock_1135235-2100_pexjne.jpg"
        sections={web3Sections}
      />

      <DaynmicServicesSection
        gridCols={{ sm: 1, md: 2, lg: 2 }}
        title="End-to-End Web3 Tech"
        description="Our team delivers Web3 solutions using cutting-edge blockchain technology, with a strong focus on security, decentralization, and usability."
        services={[
          {
            title: "Web3 Architecture",
            description:
              "Design custom Web3 architectures tailored to your decentralized project requirements.",
            benefits: [
              "Scalable and modular Web3 structures",
              "Gas-efficient smart contract design",
              "Seamless blockchain-frontend integration",
            ],
          },
          {
            title: "Development & Deployment",
            description:
              "We develop and deploy production-grade Web3 apps on Ethereum, Polygon, and more.",
            benefits: [
              "Smart contracts in Solidity, Vyper, or Rust",
              "React and Next.js-based frontend development",
              "Automated deployment with CI/CD pipelines",
            ],
          },
          {
            title: "Web3 Testing & Auditing",
            description:
              "Ensure the reliability of your Web3 apps through rigorous testing and audits.",
            benefits: [
              "Unit & integration testing with Hardhat/Foundry",
              "Smart contract security audits",
              "Performance and UX optimization",
            ],
          },
          {
            title: "Token & NFT Web3 Apps",
            description:
              "Create and manage token-based Web3 apps (ERC-20/721/1155) with full compliance and features.",
            benefits: [
              "Custom tokenomics and NFT logic",
              "NFT minting and decentralized marketplaces",
              "Cross-chain token compatibility",
            ],
          },
          {
            title: "Decentralized Identity & Social",
            description:
              "Build Web3 apps for decentralized identity and social platforms with robust frameworks.",
            benefits: [
              "Self-sovereign identity solutions",
              "Decentralized social protocol integration",
              "Privacy-preserving user authentication",
            ],
          },
          {
            title: "Cross-chain & Layer-2 Web3 Apps",
            description:
              "Enable Web3 apps to operate across blockchains and layer-2 solutions.",
            benefits: [
              "Cross-chain bridge integration",
              "Support for Optimism, Arbitrum, and zkSync",
              "Multi-chain data and asset synchronization",
            ],
          },
        ]}
        learnMoreLinks={[
          "https://example.com/web3-architecture",
          null,
          "https://example.com/web3-auditing",
          null,
          "https://example.com/web3-identity",
          null,
        ]}
      />

      <CallToAction
        title="Ready to Launch Your Web3 App?"
        description="Let our expert developers bring your decentralized Web3 application ideas to life with secure and scalable solutions."
        buttonText="Start Your Web3 Project"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Start your Web3 project!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
