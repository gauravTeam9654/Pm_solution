"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import DynamicChainSolutions from "@/components/ui/shared/DynamicChainSolutions";

const smartContractSections = [
  {
    title: "Blockchain Platforms We Support",
    description:
      "We develop and deploy smart contracts across leading blockchain platforms tailored to your use case.",
    features: [
      "Ethereum (ERC-20, ERC-721, ERC-1155)",
      "Polygon & Binance Smart Chain",
      "Solana & Avalanche",
    ],
  },
  {
    title: "Smart Contract Use Cases",
    description:
      "Our smart contract solutions are designed for diverse applications across industries.",
    features: [
      "DeFi (Decentralized Finance) protocols",
      "NFT marketplaces and tokens",
      "DAO implementations and voting systems",
    ],
  },
  {
    title: "Security & Auditing",
    description:
      "We ensure your smart contracts are secure, efficient, and audit-ready.",
    features: [
      "Comprehensive contract auditing",
      "Automated vulnerability scanning",
      "Manual code reviews and testing",
    ],
  },
  {
    title: "Development & Integration",
    description:
      "From writing custom logic to blockchain integration, we handle full lifecycle development.",
    features: [
      "Solidity & Rust-based development",
      "Smart contract deployment scripts",
      "Web3.js and Ethers.js integration",
    ],
  },
];

const SmartContractTechSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Technologies We Use for Smart Contract Deployment
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          We leverage industry-leading tools and frameworks to ensure efficient,
          secure, and scalable smart contract deployment for your blockchain
          projects.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Solidity & Rust",
              description:
                "We use Solidity for Ethereum-based contracts and Rust for high-performance blockchains like Solana, ensuring robust and secure code.",
            },
            {
              title: "Hardhat & Truffle",
              description:
                "Our team utilizes Hardhat and Truffle for streamlined development, testing, and deployment of smart contracts.",
            },
            {
              title: "Foundry",
              description:
                "Foundry is used for rapid smart contract development and testing with advanced debugging and performance optimization.",
            },
            {
              title: "Web3.js & Ethers.js",
              description:
                "We integrate smart contracts with frontends using Web3.js and Ethers.js for seamless blockchain interactions.",
            },
            {
              title: "Chainlink",
              description:
                "Chainlink is employed for secure oracles to connect smart contracts with real-world data and off-chain systems.",
            },
            {
              title: "OpenZeppelin",
              description:
                "We use OpenZeppelin’s battle-tested libraries for secure and standardized smart contract development.",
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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749191276/smartcontract_u1vael.avif"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          {
            text: "Tech Smart Connect Tech",
            onClick: () => console.log("Tech Smart Connect Tech clicked"),
          },
          { text: "Smart Contract Development", onClick: null },
        ]}
        title="Smart Contract Development Tech"
        description="Build secure, reliable, and scalable smart contracts tailored to your business needs using the latest blockchain technologies."
        ctaText="Get Started with Smart Contracts"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Smart Contract CTA clicked")}
        showTestimonial={false}
      />

      <SmartContractTechSection />

      <DynamicChainSolutions
        title="Smart Contract Capabilities"
        description="We offer robust smart contract development, integration, and auditing services for a wide range of blockchain platforms and industries."
        heroImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749191276/smartcontectsubimage_ype7tq.avif"
        sections={smartContractSections}
      />

      <DaynmicServicesSection
        gridCols={{ sm: 1, md: 2, lg: 2 }}
        title="End-to-End Smart Connect Tech"
        description="Our team delivers smart contract solutions using cutting-edge blockchain technology, with a strong focus on security, performance, and usability."
        services={[
          {
            title: "Smart Contract Architecture",
            description:
              "Design custom smart contract architectures tailored to your project requirements.",
            benefits: [
              "Modular and scalable contract structures",
              "Gas-efficient logic design",
              "Secure upgrade patterns",
            ],
          },
          {
            title: "Development & Deployment",
            description:
              "We develop and deploy production-grade smart contracts on Ethereum, BSC, and more.",
            benefits: [
              "Written in Solidity, Vyper, or Rust",
              "Integration with Web3 frontends",
              "Automated deployment scripts",
            ],
          },
          {
            title: "Contract Testing & Auditing",
            descriptionVictim:
              "Ensure the reliability of your smart contracts through rigorous testing and audits.",
            benefits: [
              "Unit & integration testing with Hardhat/Foundry",
              "Third-party security audits",
              "Static analysis and runtime monitoring",
            ],
          },
          {
            title: "Token & NFT Development",
            description:
              "Create and manage tokens (ERC-20/721/1155) with full compliance and features.",
            benefits: [
              "Custom tokenomics logic",
              "NFT minting, metadata, and royalties",
              "Marketplace integration",
            ],
          },
          {
            title: "DAO Smart Contracts",
            description:
              "Launch decentralized governance using DAO-based smart contract frameworks.",
            benefits: [
              "Voting and proposal systems",
              "Time-lock and treasury contracts",
              "Integration with Snapshot or Aragon",
            ],
          },
          {
            title: "Cross-chain & Layer-2 Support",
            description:
              "Enable your contracts to work across blockchains and layer-2 networks.",
            benefits: [
              "Bridge-compatible architecture",
              "Optimism, Arbitrum, and zkSync",
              "Multi-chain asset and logic sync",
            ],
          },
        ]}
        learnMoreLinks={[
          "https://example.com/smart-contract-architecture",
          null,
          "https://example.com/smart-contract-auditing",
          null,
          "https://example.com/dao-contracts",
          null,
        ]}
      />

      <CallToAction
        title="Ready to Launch Your Smart Contract?"
        description="Let our expert developers bring your blockchain ideas to life with secure and scalable smart contract solutions."
        buttonText="Start Your Project"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Start your smart contract project!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
