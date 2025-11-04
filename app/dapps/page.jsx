"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import DynamicChainSolutions from "@/components/ui/shared/DynamicChainSolutions";

const dexSections = [
  {
    title: "Blockchain Platforms for DEX",
    description:
      "We develop decentralized exchanges on leading blockchain platforms optimized for speed, security, and scalability.",
    features: [
      "Ethereum (Uniswap, Sushiswap protocols)",
      "Binance Smart Chain & Polygon",
      "Solana & Avalanche for high-throughput",
    ],
  },
  {
    title: "DEX Use Cases",
    description:
      "Our DEX solutions cater to various trading and financial use cases across industries.",
    features: [
      "Automated Market Makers (AMMs)",
      "Liquidity pools and yield farming",
      "Cross-chain token swapping",
    ],
  },
  {
    title: "Security & Compliance",
    description:
      "We ensure your DEX is secure, compliant, and built for user trust.",
    features: [
      "Smart contract audits for security",
      "KYC/AML integration options",
      "Liquidity and price manipulation protection",
    ],
  },
  {
    title: "Development & Integration",
    description:
      "End-to-end DEX development, from smart contracts to user interfaces.",
    features: [
      "Solidity-based AMM contracts",
      "Frontend integration with React",
      "Wallet connectivity (MetaMask, WalletConnect)",
    ],
  },
];

const DEXTechSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Technologies We Use for DEX Development
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          We leverage cutting-edge tools and frameworks to build secure,
          scalable, and efficient decentralized exchanges for your trading
          platform.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Solidity & Vyper",
              description:
                "We use Solidity and Vyper for developing secure and efficient smart contracts for Ethereum-based DEXs.",
            },
            {
              title: "Hardhat & Truffle",
              description:
                "Hardhat and Truffle streamline smart contract development, testing, and deployment for robust DEX platforms.",
            },
            {
              title: "Foundry",
              description:
                "Foundry enables rapid DEX contract development with advanced testing and optimization capabilities.",
            },
            {
              title: "Web3.js & Ethers.js",
              description:
                "We integrate DEXs with blockchains using Web3.js and Ethers.js for seamless user and wallet interactions.",
            },
            {
              title: "Chainlink",
              description:
                "Chainlink oracles provide real-time price feeds and off-chain data for reliable DEX operations.",
            },
            {
              title: "React & Next.js",
              description:
                "React and Next.js power responsive and user-friendly DEX frontends with seamless blockchain integration.",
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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749191277/dappsimage_vvc4j8.avif"
        breadcrumb={[
          { text: "Home", path: "" },
          {
            text: "Web3 Connect Tech",
            path: "/technologies",
          },
          { text: "Decentralized Exchange Development", path: null },
        ]}
        title="Decentralized Exchange Development"
        description="Launch secure, scalable, and user-friendly decentralized exchanges tailored to your trading and financial needs using advanced blockchain technologies."
        ctaText="Start Your DEX Project"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("DEX CTA clicked")}
        showTestimonial={false}
      />

      <DEXTechSection />

      <DynamicChainSolutions
        title="DEX Capabilities"
        description="We provide comprehensive DEX development, integration, and auditing services for a wide range of blockchain platforms and trading use cases."
        heroImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750737983/gold-coin-with-word-euro-it_1286328-3385_drxvmg.jpg"
        sections={dexSections}
      />

      <DaynmicServicesSection
        gridCols={{ sm: 1, md: 2, lg: 2 }}
        title="End-to-End DEX Solutions"
        description="Our team delivers decentralized exchange solutions with a focus on security, performance, and seamless user experiences."
        services={[
          {
            title: "DEX Architecture",
            description:
              "Design custom DEX architectures optimized for high throughput and low gas fees.",
            benefits: [
              "Scalable AMM and order-book models",
              "Gas-efficient smart contract design",
              "Secure wallet and API integration",
            ],
          },
          {
            title: "Development & Deployment",
            description:
              "Build and deploy production-ready DEXs on Ethereum, BSC, and other blockchains.",
            benefits: [
              "Smart contracts in Solidity or Vyper",
              "React-based user interfaces",
              "Automated deployment with CI/CD",
            ],
          },
          {
            title: "DEX Testing & Auditing",
            description:
              "Ensure your DEX is secure and reliable through comprehensive testing and audits.",
            benefits: [
              "Unit and integration testing with Hardhat/Foundry",
              "Third-party security audits",
              "Liquidity pool and price feed testing",
            ],
          },
          {
            title: "Liquidity Pool Development",
            description:
              "Create and manage liquidity pools to support trading and yield farming on your DEX.",
            benefits: [
              "Custom pool configurations",
              "Incentive mechanisms for providers",
              "Integration with AMM protocols",
            ],
          },
          {
            title: "Cross-Chain DEX",
            description:
              "Enable cross-chain swapping and interoperability for your DEX platform.",
            benefits: [
              "Bridge-compatible architecture",
              "Support for Optimism, Arbitrum, zkSync",
              "Multi-chain token synchronization",
            ],
          },
          {
            title: "Wallet Integration",
            description:
              "Seamlessly connect your DEX with popular wallets for enhanced user accessibility.",
            benefits: [
              "MetaMask and WalletConnect support",
              "Multi-wallet compatibility",
              "Secure user authentication flows",
            ],
          },
        ]}
        learnMoreLinks={[
          "https://example.com/dex-architecture",
          null,
          "https://example.com/dex-auditing",
          null,
          "https://example.com/cross-chain-dex",
          null,
        ]}
      />

      <CallToAction
        title="Ready to Launch Your Decentralized Exchange?"
        description="Let our expert developers build a secure and scalable DEX to bring your trading vision to life."
        buttonText="Start Your DEX Project"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Start your DEX project!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
