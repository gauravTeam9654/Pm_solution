"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import DynamicChainSolutions from "@/components/ui/shared/DynamicChainSolutions";

const page = () => {
  // Dynamic data for DynamicChainSolutions
  const workflowAutomationSections = [
    {
      title: "Process Automation",
      description:
        "Automate repetitive tasks and streamline business processes with intelligent workflow solutions powered by AI and machine learning.",
      features: [
        "Robotic Process Automation (RPA)",
        "AI-driven task prioritization",
        "Seamless process orchestration",
      ],
    },
    {
      title: "Workflow Analytics",
      description:
        "Gain insights into workflow performance with real-time analytics and reporting tools to optimize efficiency.",
      features: [
        "Performance tracking dashboards",
        "Bottleneck identification",
        "Predictive workflow analytics",
      ],
    },
    {
      title: "Integration Solutions",
      description:
        "Connect disparate systems and applications to create cohesive, automated workflows across your organization.",
      features: [
        "API and system integration",
        "Cross-platform compatibility",
        "Real-time data synchronization",
      ],
    },
    {
      title: "Compliance Automation",
      description:
        "Ensure regulatory compliance with automated workflows designed to enforce policies and track adherence.",
      features: [
        "Automated compliance checks",
        "Audit trail generation",
        "Policy enforcement automation",
      ],
    },
  ];

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749114518/workflowautomation_pwkujj.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Workflow Automation Solutions", path: null },
        ]}
        title="Workflow Automation Solutions"
        description="Transform your business operations with KatchinTech's cutting-edge workflow automation solutions, designed to boost productivity, reduce errors, and streamline processes."
        ctaText="Explore Workflow Automation Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Workflow Automation CTA clicked")}
        showTestimonial={false}
      />

      <DynamicChainSolutions
        title="Our IT Solutions for Workflow Automation"
        description="KatchinTech delivers innovative workflow automation solutions to optimize business processes, enhance productivity, and drive operational excellence."
        heroImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749114518/workflowautomation2_bu4vnd.avif"
        sections={workflowAutomationSections}
      />
      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Workflow Automation Solutions"
          description="Streamline and optimize your business operations with end-to-end workflow automation that reduces manual work and improves productivity."
        />
      </div>

      <DaynmicServicesSection
        gridCols={{ sm: 1, md: 2, lg: 2 }}
        title="KatchinTech's IT Services for Workflow Automation"
        description="At KatchinTech, we specialize in automating complex workflows with tailored IT solutions, empowering businesses to achieve efficiency and scalability."
        services={[
          {
            title: "Workflow Automation Consulting",
            description:
              "Leverage KatchinTech's expertise in AI and automation to design efficient workflows tailored to your business needs.",
            benefits: [
              "Identify automation opportunities",
              "Optimize process efficiency",
              "Reduce operational costs",
            ],
          },
          {
            title: "Custom Workflow Software Development",
            description:
              "KatchinTech builds custom software to automate and integrate your unique business workflows.",
            benefits: [
              "Tailored workflow solutions",
              "Integration with existing systems",
              "Scalable automation frameworks",
            ],
          },
          {
            title: "Robotic Process Automation (RPA)",
            description:
              "Automate repetitive tasks with KatchinTech's RPA solutions to free up resources and boost productivity.",
            benefits: [
              "Eliminate manual processes",
              "Improve accuracy and speed",
              "Enhance employee productivity",
            ],
          },
          {
            title: "Workflow Analytics & Reporting",
            description:
              "Gain actionable insights with KatchinTech's analytics tools for monitoring and optimizing workflows.",
            benefits: [
              "Real-time performance tracking",
              "Data-driven decision making",
              "Customized reporting dashboards",
            ],
          },
          {
            title: "Cybersecurity for Automated Workflows",
            description:
              "Protect your automated workflows with KatchinTech's robust cybersecurity measures.",
            benefits: [
              "Secure data in automated processes",
              "Compliance with industry standards",
              "Proactive threat detection",
            ],
          },
          {
            title: "Cloud-Based Workflow Solutions",
            description:
              "KatchinTech's cloud solutions provide scalable and accessible workflow automation systems.",
            benefits: [
              "Access workflows from anywhere",
              "Reduce infrastructure costs",
              "Scale automation with growth",
            ],
          },
        ]}
        learnMoreLinks={[
          "https://example.com/workflow-automation-consulting",
          null,
          "https://example.com/rpa-solutions",
          null,
          "https://example.com/workflow-cybersecurity",
          null,
        ]}
      />

      <CallToAction
        title="Revolutionize Your Business with Workflow Automation"
        description="Discover KatchinTech's advanced automation solutions to streamline processes, enhance productivity, and drive business success."
        buttonText="Discover Workflow Automation Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Workflow Automation CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
