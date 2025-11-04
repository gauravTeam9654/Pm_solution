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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749113283/workforcemangment_q65z8e.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Workforce Management Service", path: null },
        ]}
        title="Workforce Management Services"
        description="Optimize your workforce operations with KatchinTech's innovative IT solutions, designed to enhance productivity, streamline HR processes, and empower your team."
        ctaText="Explore Workforce Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Workforce Services CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        gridCols={{ sm: 1, md: 2, lg: 3 }}
        title="KatchinTech's IT Services for Workforce Management"
        description="At KatchinTech, we understand the challenges of managing a modern workforce. Our tailored IT services empower businesses with efficient, scalable, and secure workforce management solutions."
        services={[
          {
            title: "Workforce Technology Consulting",
            description:
              "Leverage KatchinTech's expertise in AI, cloud, and analytics to optimize workforce operations.",
            benefits: [
              "Enhance employee scheduling and resource allocation",
              "Improve decision-making with workforce analytics",
              "Streamline HR process automation",
            ],
          },
          {
            title: "Custom HR Software Development",
            description:
              "KatchinTech delivers bespoke HR software tailored to your business needs.",
            benefits: [
              "Develop solutions for unique HR workflows",
              "Integrate with existing HR systems",
              "Ensure scalability and compliance",
            ],
          },
          {
            title: "Employee Scheduling Automation",
            description:
              "Automate complex scheduling processes to boost efficiency with KatchinTech's solutions.",
            benefits: [
              "Optimize shift planning and staffing",
              "Reduce scheduling conflicts",
              "Enhance employee satisfaction",
            ],
          },
          {
            title: "Workforce Analytics",
            description:
              "KatchinTech's advanced analytics tools provide actionable insights for workforce management.",
            benefits: [
              "Real-time employee performance tracking",
              "Predictive analytics for talent management",
              "Customized HR dashboards",
            ],
          },
          {
            title: "Cybersecurity for HR Systems",
            description:
              "Protect sensitive employee data with KatchinTech's robust cybersecurity solutions.",
            benefits: [
              "Implement advanced encryption and security protocols",
              "Ensure compliance with labor regulations",
              "Proactively detect and mitigate threats",
            ],
          },
          {
            title: "Cloud-Based Workforce Solutions",
            description:
              "KatchinTech's cloud solutions enable scalable and accessible workforce management systems.",
            benefits: [
              "Access HR data securely from anywhere",
              "Reduce infrastructure costs",
              "Seamlessly scale with business growth",
            ],
          },
        ]}
        learnMoreLinks={[
          "https://example.com/workforce-consulting",
          null,
          "https://example.com/scheduling-automation",
          null,
          "https://example.com/hr-cybersecurity",
          null,
        ]}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Workforce Management Services"
          description="Streamline employee scheduling, attendance, and performance tracking with comprehensive workforce management solutions."
        />
      </div>

      <SolutionsShowcase
        title="Industries We Care For"
        subtitle="Stay ahead in workforce management with KatchinTech's advanced IT solutions, designed to drive productivity, compliance, and employee engagement across diverse industries."
        solutions={[
          {
            title: "BPO",
            description:
              "Enhance BPO functions with KatchinTech's automated workforce solutions for seamless operations.",
            features: [
              "Automate task allocation and scheduling",
              "Improve agent performance with real-time analytics",
              "Ensure compliance with industry standards",
            ],
          },
          {
            title: "Technology Companies",
            description:
              "Ensure timely software project completions by amplifying team productivity with KatchinTech's solutions.",
            features: [
              "Optimize developer scheduling and task management",
              "Integrate with project management tools",
              "Enhance team collaboration and efficiency",
            ],
          },
          {
            title: "Digital Agencies",
            description:
              "Optimize your creative agency's processes to enhance client satisfaction and project success.",
            features: [
              "Streamline creative team workflows",
              "Automate project tracking and reporting",
              "Improve resource allocation for client projects",
            ],
          },
          {
            title: "Staffing & Recruiting",
            description:
              "Streamline scheduling, performance metrics, and engagement monitoring for seamless staffing operations.",
            features: [
              "Automate candidate scheduling and interviews",
              "Track recruiter performance with analytics",
              "Enhance client and candidate engagement",
            ],
          },
          {
            title: "BPO & KPO",
            description:
              "Enhance BPO & KPO functions with KatchinTech's automated workforce solutions for a competitive edge.",
            features: [
              "Automate complex process workflows",
              "Improve service delivery with performance insights",
              "Ensure data security and compliance",
            ],
          },
          {
            title: "CX & Contact Center",
            description:
              "Elevate customer interactions by optimizing agent schedules and boosting client contentment.",
            features: [
              "Optimize agent scheduling to reduce wait times",
              "Monitor customer interaction metrics in real-time",
              "Integrate with CRM systems for seamless operations",
            ],
          },
          {
            title: "Consulting Firms",
            description:
              "Boost consulting efficiency with KatchinTech's workforce management tools tailored for dynamic teams.",
            features: [
              "Automate consultant scheduling and billing",
              "Track project progress with real-time analytics",
              "Enhance client reporting and engagement",
            ],
          },
        ]}
      />

      <SolutionsShowcase
        title="Workforce Management Use Cases"
        subtitle="Maximize workforce efficiency with KatchinTech's advanced solutions, offering real-time insights, task monitoring, and streamlined operations to boost productivity and employee engagement."
        sectionBackgroundColor="#f3f4f6" // Default background color
        solutions={[
          {
            title: "Attendance and Shift Scheduling",
            description:
              "Effortlessly manage attendance and streamline shift scheduling for optimized workforce allocation.",
            features: [
              "Smooth scheduling with automated attendance reports",
              "Eliminate overtime violations for cost control",
              "Optimize workforce allocation",
            ],
          },
          {
            title: "GPS Workforce Management",
            description:
              "Optimize workforce management with GPS-based attendance tracking and real-time location insights.",
            features: [
              "Real-time attendance tracking",
              "Location-verified clock-ins",
              "Enhanced reporting for informed decision-making",
            ],
          },
          {
            title: "On-Premise Teams Management",
            description:
              "Empower on-premise teams with features to enhance coordination, track tasks, and optimize performance.",
            features: [
              "Boost workforce efficiency",
              "Facilitate effortless timesheet management",
              "Optimize overtime handling for cost savings",
            ],
          },
          {
            title: "Field Service Management",
            description:
              "Efficiently manage field service operations with location-based tracking and streamlined task allocation.",
            features: [
              "Simplify task management and leave management",
              "Streamline payroll and online shift scheduling",
              "Enhance field operation efficiency",
            ],
          },
          {
            title: "Insights For Business Analytics",
            description:
              "Unlock valuable business insights with analytics and reporting features.",
            features: [
              "Data-driven performance assessment",
              "Optimized workforce allocation",
              "Customized performance dashboards for strategic planning",
            ],
          },
          {
            title: "Employee Engagement and Performance Tracking",
            description:
              "Boost employee engagement and performance with real-time feedback and goal tracking tools.",
            features: [
              "Track employee performance metrics in real-time",
              "Provide instant feedback for continuous improvement",
              "Enhance engagement with personalized goal setting",
            ],
          },
        ]}
      />

      <CallToAction
        title="Transform Your Workforce Management"
        description="Experience KatchinTech's revolutionary technology that streamlines HR workflows and boosts employee productivity."
        buttonText="Discover Workforce Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Workforce Services CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
