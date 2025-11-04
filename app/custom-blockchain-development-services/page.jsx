"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";
import DynamicWhySection from "@/components/ui/shared/DynamicWhySection";

const page = () => {
  const customBlockchainProcesses = [
    {
      title: "Business Requirements Analysis",
      description:
        "We conduct a thorough analysis of your business needs, operational challenges, and goals to design custom blockchain solutions that align with your vision. Our team identifies high-impact use cases to ensure measurable outcomes and seamless integration.",
    },
    {
      title: "Tailored Blockchain Solution Design",
      description:
        "We create bespoke blockchain architectures tailored to your industry and use case. This includes selecting optimal protocols, designing smart contracts, and planning scalable integrations to deliver a solution that maximizes efficiency and ROI.",
    },
    {
      title: "Platform & Technology Customization",
      description:
        "Our experts customize blockchain platforms (e.g., Ethereum, Hyperledger, Solana) to meet your specific requirements. We prioritize scalability, security, and interoperability to deliver a robust, future-proof blockchain solution.",
    },
    {
      title: "Custom Development & Prototyping",
      description:
        "We build custom blockchain solutions, including smart contracts and decentralized applications, with iterative prototyping. This ensures alignment with your goals, minimizes risks, and validates functionality before full-scale deployment.",
    },
    {
      title: "Integration & Deployment Support",
      description:
        "We provide end-to-end integration of custom blockchain solutions with your existing systems, followed by seamless deployment. Our team ensures compatibility, performance, and reliability across your infrastructure.",
    },
    {
      title: "Ongoing Maintenance & Optimization",
      description:
        "Our continuous support includes monitoring performance, updating solutions to align with blockchain advancements, and optimizing for scalability and security. We ensure your custom blockchain remains cutting-edge and adaptable.",
    },
  ];

  const customBlockchainServices = [
    {
      title: "Custom Blockchain Development",
      description:
        "We build tailored blockchain solutions, including private, public, or hybrid networks, designed to meet your unique business needs. From supply chain to finance, our solutions drive efficiency, transparency, and innovation across industries.",
      icon: "M5 3v16l7-3 7 3V3H5zm2 2h10v12.586l-5-2.143-5 2.143V5z",
    },
    {
      title: "Smart Contract Development",
      description:
        "Our team develops secure, custom smart contracts using Solidity, Rust, or Vyper. We ensure robust functionality, gas efficiency, and thorough testing to support your blockchain applications with reliability and trust.",
      icon: "M10 2a8 8 0 100 16 8 8 0 000-16zm0 2a6 6 0 110 12 6 6 0 010-12zm0 2a1 1 0 100 2 1 1 0 000-2z",
    },
    {
      title: "Blockchain Integration Services",
      description:
        "We seamlessly integrate custom blockchain solutions with your existing systems, ensuring interoperability and performance. Our expertise spans APIs, oracles, and cross-chain bridges to enhance your operational capabilities.",
      icon: "M4 4h12v12H4V4zm2 2v8h8V6H6zm2 2h4v4H8V8z",
    },
    {
      title: "Tokenization & Digital Asset Creation",
      description:
        "We design and deploy custom tokenized assets, including NFTs, utility tokens, and securities. Our solutions ensure compliance, scalability, and integration with your business model for innovative financial and operational applications.",
      icon: "M10 2a8 8 0 100 16 8 8 0 000-16zm1 4h2v6h-2V6zm-2 4H7v2h2v-2z",
    },
  ];

  const customBlockchainData = {
    image: {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686838/devblockchain_tzfi4c.jpg",
      alt: "Custom Blockchain Solutions",
      width: "1280",
      height: "800",
      srcSet:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686838/devblockchain_tzfi4c.jpg 320w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686838/devblockchain_tzfi4c.jpg 640w, https://res.cloudinary.com/dwyqvicfz/image/upload/v1750686838/devblockchain_tzfi4c.jpg 1280w",
    },
    title: "Custom Blockchain Solutions Matter",
    description:
      "Custom blockchain solutions empower businesses with tailored, secure, and scalable systems. Our services deliver end-to-end development and integration, ensuring your blockchain solution aligns perfectly with your operational goals.",
    features: [
      {
        title: "Tailored Business Solutions",
        desc: "We design blockchain solutions that align with your specific business needs, enhancing efficiency, transparency, and profitability through customized decentralized systems.",
      },
      {
        title: "Expert Development Expertise",
        desc: "Our blockchain developers provide deep technical expertise, delivering custom solutions that are secure, scalable, and optimized for your industry’s unique challenges.",
      },
      {
        title: "Scalable & Future-Proof Systems",
        desc: "We build blockchain solutions that scale with your business, ensuring adaptability to evolving technologies, regulations, and market demands for long-term success.",
      },
    ],
    ctaButton: {
      text: "Get Started Now",
      href: "/contact-us",
    },
  };

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749031829/custmblokcahin_sd6ieq.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Custom-blockchain-development-services", path: null },
        ]}
        title="Custom Blockchain Development Services"
        description="Transform your business with bespoke blockchain solutions tailored to your unique needs. Our expert team delivers secure, scalable, and innovative decentralized applications and platforms to drive efficiency and growth."
        ctaText="Launch Your Custom Blockchain Solution"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Custom Blockchain CTA clicked")}
      />

      <DynamicWhySection data={customBlockchainData} imagePosition="left" />
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-extrabold text-body text-center mb-6">
            Our Custom Blockchain Expertise
          </h2>
          <p className="text-lg text-muted text-center mb-12 max-w-3xl mx-auto leading-relaxed">
            Discover our tailored blockchain development services, designed to
            deliver innovative, secure, and scalable solutions that transform
            your business operations.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {customBlockchainServices.map((service, index) => (
              <div
                key={index}
                className="bg-subtle rounded-2xl p-8 hover:bg-white hover:border border-accent"
              >
                <svg
                  className="w-14 h-14 text-accent mb-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d={service.icon} />
                </svg>
                <h3 className="text-2xl font-semibold text-body mb-4">
                  {service.title}
                </h3>
                <p className="text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="">
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="custom-blockchain-process"
          title="Our Custom Blockchain Development Process"
          description="A detailed overview of our expert-led process for designing, developing, and deploying tailored blockchain solutions that deliver measurable results."
          processes={customBlockchainProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
