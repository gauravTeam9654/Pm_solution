"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import SolutionsShowcase from "@/components/ui/shared/SolutionsShowcase";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";

const page = () => {
  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749113279/fincilaservices_b0ubx4.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Financial Management Services", path: null },
        ]}
        title="Financial Management Services"
        description="Transform your financial operations with KatchinTech's cutting-edge IT solutions, designed to enhance efficiency, ensure compliance, and drive growth."
        ctaText="Explore Financial Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Financial Services CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="KatchinTech's IT Services for Financial Management"
        description="At KatchinTech, we understand the unique challenges of financial management. Our tailored IT services empower businesses with seamless, secure, and scalable financial solutions."
        services={[
          {
            title: "Financial Technology Consulting",
            description:
              "Leverage KatchinTech's expertise in AI, blockchain, and cloud technologies to optimize your financial operations.",
            benefits: [
              "Enhance system reliability and security",
              "Improve financial decision-making with data analytics",
              "Ensure seamless transaction traceability",
            ],
          },
          {
            title: "Custom Financial Software Development",
            description:
              "KatchinTech delivers bespoke financial software tailored to your business needs.",
            benefits: [
              "Develop solutions for unique financial workflows",
              "Integrate with existing financial systems",
              "Ensure scalability and compliance",
            ],
          },
          {
            title: "Financial Process Automation",
            description:
              "Automate complex financial processes to boost efficiency and reduce errors with KatchinTech's solutions.",
            benefits: [
              "Streamline accounting and reporting tasks",
              "Minimize manual intervention",
              "Enhance accuracy in financial operations",
            ],
          },
          {
            title: "Financial Data Analytics",
            description:
              "KatchinTech's advanced analytics tools provide actionable insights for financial decision-making.",
            benefits: [
              "Real-time financial performance tracking",
              "Predictive analytics for risk management",
              "Customized reporting dashboards",
            ],
          },
          {
            title: "Cybersecurity for Financial Systems",
            description:
              "Protect your financial data with KatchinTech's robust cybersecurity solutions.",
            benefits: [
              "Implement advanced encryption and security protocols",
              "Ensure compliance with financial regulations",
              "Proactively detect and mitigate threats",
            ],
          },
          {
            title: "Cloud-Based Financial Solutions",
            description:
              "KatchinTech's cloud solutions enable scalable and accessible financial management systems.",
            benefits: [
              "Access financial data securely from anywhere",
              "Reduce infrastructure costs",
              "Seamlessly scale with business growth",
            ],
          },
        ]}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Financial Management Services"
          description="Optimize your financial operations with expert management solutions, including budgeting, forecasting, and risk assessment."
        />
      </div>

      <SolutionsShowcase
        title="KatchinTech's Innovative Financial Solutions"
        subtitle="Stay ahead in the financial industry with KatchinTech's advanced IT solutions, designed to drive efficiency, compliance, and growth."
        solutions={[
          {
            title: "Financial Process Automation Software",
            description:
              "Optimize financial operations with KatchinTech's automation tools.",
            features: [
              "Enhance data accuracy and reporting",
              "Automate bookkeeping and compliance tasks",
              "Streamline revenue and risk management",
            ],
          },
          {
            title: "Automated Accounting Software",
            description:
              "Revolutionize accounting with KatchinTech's automated solutions.",
            features: [
              "Reduce manual accounting errors",
              "Improve multi-entity financial tracking",
              "Simplify data reconciliation",
            ],
          },
          {
            title: "Enterprise Financial Software",
            description:
              "Tailored solutions by KatchinTech to meet complex organizational IT needs.",
            features: [
              "Manage large-scale financial processes",
              "Support comprehensive ledger management",
              "Automate invoicing and compliance",
            ],
          },
          {
            title: "Smart Billing Systems",
            description:
              "KatchinTech's intelligent billing solutions for seamless operations.",
            features: [
              "Automate invoice creation and delivery",
              "Minimize billing disputes",
              "Integrate with financial ecosystems",
            ],
          },
          {
            title: "Dynamic Pricing Software",
            description:
              "KatchinTech's pricing tools for competitive financial strategies.",
            features: [
              "Real-time market-driven pricing",
              "Automated pricing rule enforcement",
              "Optimize revenue with advanced algorithms",
            ],
          },
          {
            title: "Cash Flow Management Systems",
            description:
              "Comprehensive cash flow management and forecasting by KatchinTech.",
            features: [
              "Monitor cash positions in real-time",
              "Automate cash flow predictions",
              "Integrate with multiple banking systems",
            ],
          },
        ]}
      />

      <CallToAction
        title="Transform Your Financial Future"
        description="Experience KatchinTech's revolutionary technology that streamlines financial workflows and boosts productivity."
        buttonText="Discover Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Financial Services CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
