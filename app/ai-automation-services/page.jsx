"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import DynamicChainSolutions from "@/components/ui/shared/DynamicChainSolutions";

const page = () => {
  // Dynamic data for DynamicChainSolutions
  const aiAutomationSections = [
    {
      title: "Intelligent Process Automation",
      description:
        "Leverage AI and machine learning to automate complex business processes, enhancing efficiency and decision-making.",
      features: [
        "AI-powered process optimization",
        "Machine learning-driven insights",
        "Cognitive task automation",
      ],
    },
    {
      title: "AI-Driven Analytics",
      description:
        "Harness AI to analyze data in real-time, providing actionable insights for smarter business decisions.",
      features: [
        "Predictive analytics dashboards",
        "Pattern recognition and forecasting",
        "Automated data interpretation",
      ],
    },
    {
      title: "AI Integration Solutions",
      description:
        "Seamlessly integrate AI capabilities into existing systems to create intelligent, automated workflows.",
      features: [
        "AI API and platform integration",
        "Cross-system AI compatibility",
        "Real-time AI data processing",
      ],
    },
    {
      title: "AI Compliance Automation",
      description:
        "Use AI to ensure regulatory compliance through automated monitoring and policy enforcement.",
      features: [
        "AI-driven compliance monitoring",
        "Automated audit reporting",
        "Intelligent policy adherence",
      ],
    },
  ];

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749114517/aiautomation_nbe834.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "AI Automation Solutions", path: null },
        ]}
        title="AI Automation Solutions"
        description="Transform your business with KatchinTech's cutting-edge AI automation solutions, designed to enhance productivity, reduce errors, and drive intelligent decision-making."
        ctaText="Explore AI Automation Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("AI Automation CTA clicked")}
        showTestimonial={false}
      />

      <DynamicChainSolutions
        title="Our IT Solutions for AI Automation"
        description="KatchinTech delivers innovative AI automation solutions to optimize business processes, enhance intelligence, and drive operational excellence."
        heroImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749114516/aiauto2_izaxrg.avif"
        sections={aiAutomationSections}
      />
      <div className="bg-slate-800">
        <MultiPlatformHero
          title="AI Automation Services"
          description="Leverage artificial intelligence to automate complex tasks, enhance decision-making, and unlock new efficiencies across your organization."
        />
      </div>

      <DaynmicServicesSection
        gridCols={{ sm: 1, md: 2, lg: 2 }}
        title="KatchinTech's IT Services for AI Automation"
        description="At KatchinTech, we specialize in leveraging AI to automate complex processes, empowering businesses with intelligent, scalable solutions."
        services={[
          {
            title: "AI Automation Consulting",
            description:
              "Leverage KatchinTech's expertise in AI to design intelligent automation strategies tailored to your business needs.",
            benefits: [
              "Identify AI automation opportunities",
              "Optimize decision-making processes",
              "Reduce operational costs with AI",
            ],
          },
          {
            title: "Custom AI Software Development",
            description:
              "KatchinTech builds custom AI-driven software to automate and enhance your unique business processes.",
            benefits: [
              "Tailored AI automation solutions",
              "Integration with existing systems",
              "Scalable AI frameworks",
            ],
          },
          {
            title: "AI-Powered Process Automation",
            description:
              "Automate repetitive tasks with KatchinTech's AI solutions to boost productivity and accuracy.",
            benefits: [
              "Eliminate manual processes with AI",
              "Improve speed and precision",
              "Enhance employee productivity",
            ],
          },
          {
            title: "AI Analytics & Insights",
            description:
              "Gain actionable insights with KatchinTech's AI-powered analytics tools for smarter decision-making.",
            benefits: [
              "Real-time AI-driven insights",
              "Predictive analytics for planning",
              "Customized AI reporting dashboards",
            ],
          },
          {
            title: "Cybersecurity for AI Automation",
            description:
              "Protect your AI-driven workflows with KatchinTech's robust cybersecurity measures.",
            benefits: [
              "Secure AI-processed data",
              "Compliance with industry standards",
              "AI-based threat detection",
            ],
          },
          {
            title: "Cloud-Based AI Solutions",
            description:
              "KatchinTech's cloud-based AI solutions provide scalable and accessible automation systems.",
            benefits: [
              "Access AI automation from anywhere",
              "Reduce infrastructure costs",
              "Scale AI solutions with growth",
            ],
          },
        ]}
        learnMoreLinks={[
          "https://example.com/ai-automation-consulting",
          null,
          "https://example.com/ai-solutions",
          null,
          "https://example.com/ai-cybersecurity",
          null,
        ]}
      />

      <CallToAction
        title="Revolutionize Your Business with AI Automation"
        description="Discover KatchinTech's advanced AI automation solutions to streamline processes, enhance intelligence, and drive business success."
        buttonText="Discover AI Automation Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("AI Automation CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
