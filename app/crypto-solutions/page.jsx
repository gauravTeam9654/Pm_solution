"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import DynamicChainSolutions from "@/components/ui/shared/DynamicChainSolutions";

const cryptoSections = [
  {
    title: "Cryptocurrency Platforms We Support",
    description:
      "We build and deploy cryptocurrency solutions across leading blockchain platforms tailored to your needs.",
    features: [
      "Bitcoin & Ethereum (Wallets, Tokens)",
      "Binance Smart Chain & Polygon",
      "Cardano & Solana",
    ],
  },
  {
    title: "Crypto Use Cases",
    description:
      "Our crypto solutions power a wide range of applications for financial and decentralized ecosystems.",
    features: [
      "Decentralized exchanges (DEXs)",
      "Crypto wallets and payment gateways",
      "Token creation and management",
    ],
  },
  {
    title: "Security & Compliance",
    description:
      "We ensure your crypto applications are secure, compliant, and user-friendly.",
    features: [
      "Smart contract and wallet security audits",
      "KYC/AML compliance integration",
      "Multi-signature and MPC wallet security",
    ],
  },
  {
    title: "Crypto Development & Integration",
    description:
      "We handle the full lifecycle of crypto app development, from smart contracts to frontend integration.",
    features: [
      "Solidity & Rust-based smart contracts",
      "Frontend development with React and Next.js",
      "APIs for blockchain and wallet integration",
    ],
  },
];

const CryptoTechSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Technologies We Use for Crypto Development
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          We leverage cutting-edge tools and frameworks to deliver secure,
          scalable, and efficient cryptocurrency applications for your
          blockchain projects.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Solidity & Rust",
              description:
                "We use Solidity for Ethereum-based crypto apps and Rust for high-performance chains like Solana and Cardano.",
            },
            {
              title: "Hardhat & Truffle",
              description:
                "Our team uses Hardhat and Truffle for streamlined smart contract development, testing, and deployment for crypto apps.",
            },
            {
              title: "Web3.js & Ethers.js",
              description:
                "We integrate crypto apps with blockchains using Web3.js and Ethers.js for seamless wallet and transaction interactions.",
            },
            {
              title: "BitcoinJS & CardanoJS",
              description:
                "We utilize BitcoinJS and CardanoJS for building secure Bitcoin and Cardano-based crypto applications.",
            },
            {
              title: "Chainlink",
              description:
                "Chainlink provides secure oracles to connect crypto apps with real-world data and price feeds.",
            },
            {
              title: "React & Next.js",
              description:
                "We build responsive and scalable crypto frontends with React and Next.js, integrated with blockchain networks.",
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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749191278/cryptocurency_pkg7az.avif"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          {
            text: "Crypto Connect Tech",
            onClick: () => console.log("Crypto Connect Tech clicked"),
          },
          { text: "Crypto Development", onClick: null },
        ]}
        title="Cryptocurrency Development Tech"
        description="Build secure, scalable, and innovative cryptocurrency applications tailored to your business needs using the latest blockchain technologies."
        ctaText="Get Started with Crypto"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Crypto CTA clicked")}
        showTestimonial={false}
      />

      <CryptoTechSection />

      <DynamicChainSolutions
        title="Crypto Capabilities"
        description="We offer comprehensive cryptocurrency development, integration, and auditing services for a wide range of blockchain platforms and financial use cases."
        heroImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750740060/cryptosolution_mmgu04.jpg"
        sections={cryptoSections}
      />

      <DaynmicServicesSection
        gridCols={{ sm: 1, md: 2, lg: 2 }}
        title="End-to-End Crypto Tech"
        description="Our team delivers cryptocurrency solutions using advanced blockchain technology, with a focus on security, compliance, and usability."
        services={[
          {
            title: "Crypto Architecture",
            description:
              "Design custom cryptocurrency architectures tailored to your project requirements.",
            benefits: [
              "Scalable and secure crypto structures",
              "Gas-efficient smart contract design",
              "Seamless blockchain-wallet integration",
            ],
          },
          {
            title: "Development & Deployment",
            description:
              "We develop and deploy production-grade crypto apps on Ethereum, Bitcoin, and more.",
            benefits: [
              "Smart contracts in Solidity or Rust",
              "React and Next.js-based frontend development",
              "Automated deployment with CI/CD pipelines",
            ],
          },
          {
            title: "Crypto Testing & Auditing",
            description:
              "Ensure the reliability of your crypto apps through rigorous testing and audits.",
            benefits: [
              "Unit & integration testing with Hardhat/Truffle",
              "Smart contract and wallet security audits",
              "Performance and UX optimization",
            ],
          },
          {
            title: "Token Development",
            description:
              "Create and manage cryptocurrency tokens (ERC-20, BEP-20) with full compliance and features.",
            benefits: [
              "Custom tokenomics design",
              "Token minting and distribution",
              "Cross-chain token compatibility",
            ],
          },
          {
            title: "Crypto Wallets",
            description:
              "Build secure and user Hedera Hashgraph-based wallets for crypto asset management.",
            benefits: [
              "Multi-signature and MPC wallet security",
              "Support for hot and cold wallets",
              "Integration with major blockchains",
            ],
          },
          {
            title: "Decentralized Exchanges",
            description:
              "Develop decentralized exchanges (DEXs) for secure and efficient crypto trading.",
            benefits: [
              "Automated market maker (AMM) logic",
              "Liquidity pool integration",
              "Cross-chain trading support",
            ],
          },
        ]}
        learnMoreLinks={[
          "https://example.com/crypto-architecture",
          null,
          "https://example.com/crypto-auditing",
          null,
          "https://example.com/crypto-wallets",
          null,
        ]}
      />

      <CallToAction
        title="Ready to Launch Your Crypto App?"
        description="Let our expert developers bring your cryptocurrency application ideas to life with secure and scalable solutions."
        buttonText="Start Your Crypto Project"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Start your Crypto project!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
