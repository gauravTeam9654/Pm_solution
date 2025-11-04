"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import DynamicChainSolutions from "@/components/ui/shared/DynamicChainSolutions";

const page = () => {
  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749113282/supply-chain_keu5ih.jpg"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          {
            text: "Industries",
            onClick: () => console.log("Industries clicked"),
          },
          { text: "Supply Chain Management Services", onClick: null },
        ]}
        title="Supply Chain Management Services"
        description="Optimize your supply chain with KatchinTech's innovative IT solutions, designed to enhance efficiency, streamline logistics, and drive operational excellence."
        ctaText="Explore Supply Chain Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Supply Chain Services CTA clicked")}
        showTestimonial={false}
      />

      <DynamicChainSolutions />
      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Supply Chain Services"
          description="Enhance your supply chain efficiency with end-to-end solutions for logistics, inventory management, and demand forecasting."
        />
      </div>

      <DaynmicServicesSection
        gridCols={{ sm: 1, md: 2, lg: 2 }}
        title="KatchinTech's IT Services for Supply Chain Management"
        description="At KatchinTech, we understand the complexities of modern supply chains. Our tailored IT services empower businesses with efficient, scalable, and intelligent supply chain solutions."
        services={[
          {
            title: "Supply Chain Technology Consulting",
            description:
              "Leverage KatchinTech's expertise in AI, IoT, and analytics to optimize supply chain operations.",
            benefits: [
              "Enhance demand forecasting and planning",
              "Improve supply chain visibility",
              "Streamline logistics automation",
            ],
          },
          {
            title: "Custom Supply Chain Software Development",
            description:
              "KatchinTech delivers bespoke software tailored to your supply chain needs.",
            benefits: [
              "Develop solutions for unique supply chain workflows",
              "Integrate with existing ERP and SCM systems",
              "Ensure scalability and real-time data access",
            ],
          },
          {
            title: "Logistics Automation",
            description:
              "Automate complex logistics processes to boost efficiency with KatchinTech's solutions.",
            benefits: [
              "Optimize route planning and fleet management",
              "Reduce delivery times and costs",
              "Enhance shipment tracking",
            ],
          },
          {
            title: "Supply Chain Analytics",
            description:
              "KatchinTech's advanced analytics tools provide actionable insights for supply chain management.",
            benefits: [
              "Real-time supply chain performance tracking",
              "Predictive analytics for demand and risk",
              "Customized supply chain dashboards",
            ],
          },
          {
            title: "Cybersecurity for Supply Chain Systems",
            description:
              "Protect sensitive supply chain data with KatchinTech's robust cybersecurity solutions.",
            benefits: [
              "Implement advanced encryption and security protocols",
              "Ensure compliance with industry standards",
              "Proactively detect and mitigate threats",
            ],
          },
          {
            title: "Cloud-Based Supply Chain Solutions",
            description:
              "KatchinTech's cloud solutions enable scalable and accessible supply chain management systems.",
            benefits: [
              "Access supply chain data securely from anywhere",
              "Reduce infrastructure costs",
              "Seamlessly scale with business growth",
            ],
          },
        ]}
        learnMoreLinks={[
          "https://example.com/supply-chain-consulting",
          null,
          "https://example.com/logistics-automation",
          null,
          "https://example.com/supply-chain-cybersecurity",
          null,
        ]}
      />

      <CallToAction
        title="Transform Your Supply Chain Management"
        description="Experience KatchinTech's revolutionary technology that streamlines logistics, enhances visibility, and boosts supply chain efficiency."
        buttonText="Discover Supply Chain Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Supply Chain Services CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
