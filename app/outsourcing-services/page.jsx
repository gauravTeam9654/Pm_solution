"use client";
import HiringHeroSection from "@/components/ui/shared/HiringHeroSection";
import TechStacks from "@/components/ui/TechStacks";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import FAQSection from "@/components/ui/FAQSection";

const outsourcingStats = [
  { number: "70%", label: "Average Cost Savings" },
  { number: "48hrs", label: "Setup Time" },
  { number: "99%", label: "Client Retention Rate" },
];

const outsourcingFeatures = [
  {
    title: "Global Talent Access",
    description:
      "Access skilled professionals from around the world with diverse expertise and competitive rates.",
  },
  {
    title: "Scalable Solutions",
    description:
      "Scale your team up or down based on project demands without long-term commitments.",
  },
  {
    title: "24/7 Operations",
    description:
      "Round-the-clock operations across different time zones to accelerate your business growth.",
  },
];

const outsourcingProcesses = [
  {
    title: "Business Analysis & Strategy",
    description:
      "Analyze your business processes to identify optimal outsourcing opportunities and cost-benefit scenarios.",
  },
  {
    title: "Vendor Selection & Partnership",
    description:
      "Select the best outsourcing partners based on expertise, reliability, and cultural fit for your organization.",
  },
  {
    title: "Transition Planning & Setup",
    description:
      "Create detailed transition plans, knowledge transfer protocols, and establish communication frameworks.",
  },
  {
    title: "Quality Assurance & Monitoring",
    description:
      "Implement robust quality control measures, performance metrics, and continuous monitoring systems.",
  },
  {
    title: "Performance Optimization",
    description:
      "Regularly assess and optimize outsourced operations to ensure maximum efficiency and value delivery.",
  },
  {
    title: "Governance & Relationship Management",
    description:
      "Maintain strong vendor relationships through effective governance, regular reviews, and strategic alignment.",
  },
];

const outsourcingServiceOfferings = [
  {
    title: "Software Development Outsourcing",
    description:
      "Complete software development lifecycle outsourcing including web applications, mobile apps, enterprise software, and custom solutions. Our global development teams work across multiple time zones to ensure faster delivery while maintaining high code quality. We handle everything from requirements analysis and architecture design to development, testing, deployment, and ongoing maintenance with transparent communication and agile methodologies.",
  },
  {
    title: "IT Infrastructure & Support",
    description:
      "Comprehensive IT infrastructure management and 24/7 technical support services. From server management and network administration to help desk support and system monitoring, our certified professionals ensure your IT operations run smoothly. We provide cloud migration services, cybersecurity solutions, disaster recovery planning, and proactive maintenance to minimize downtime and maximize system performance.",
  },
  {
    title: "Business Process Outsourcing (BPO)",
    description:
      "Streamline your business operations by outsourcing non-core processes like customer service, data entry, accounting, HR administration, and back-office operations. Our BPO services help you reduce operational costs by up to 60% while improving efficiency and service quality. We provide multilingual support, compliance management, and customized workflows tailored to your industry requirements.",
  },
  {
    title: "Digital Marketing & Content",
    description:
      "Outsource your digital marketing efforts to specialized teams including SEO specialists, content creators, social media managers, and PPC experts. Our marketing outsourcing services cover content strategy, blog writing, graphic design, video production, email marketing campaigns, and comprehensive digital marketing strategies that drive measurable results and ROI for your business.",
  },
  {
    title: "Finance & Accounting Services",
    description:
      "Professional financial management and accounting services including bookkeeping, tax preparation, financial analysis, payroll processing, and compliance reporting. Our certified accountants and financial analysts use latest accounting software and follow international standards to ensure accuracy and compliance. We provide monthly financial reports, budget planning, and strategic financial consulting to support your business growth.",
  },
  {
    title: "Data Analytics & Research",
    description:
      "Leverage advanced data analytics and market research capabilities through our specialized outsourcing teams. We provide data mining, statistical analysis, market research, competitive intelligence, and business intelligence solutions. Our data scientists and research analysts help you make informed decisions through comprehensive reports, predictive modeling, and actionable insights derived from your business data.",
  },
];

const page = () => {
  return (
    <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <HiringHeroSection
        title="Strategic Business Outsourcing Solutions"
        subtitle="Scale your operations, reduce costs, and focus on what matters most"
        description="Partner with us to outsource non-core functions to expert teams worldwide. From software development to business processes, we help you achieve operational excellence while maintaining quality and reducing costs by up to 70%."
        primaryButtonText="Start Outsourcing Today"
        primaryButtonLink="#contact"
        secondaryButtonText="Explore Services"
        secondaryButtonLink="#services"
        imageSrc="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80"
        imageAlt="Global business outsourcing team collaboration"
        stats={outsourcingStats}
        features={outsourcingFeatures}
      />

      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 rounded-full text-sm font-bold mb-6 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              GLOBAL OUTSOURCING EXCELLENCE
            </div>
            <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-8">
              Transform Your Business Operations
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Discover our comprehensive outsourcing solutions designed to
              optimize costs, enhance efficiency, and accelerate your business
              growth through strategic partnerships.
            </p>
          </div>

          <div className="space-y-8">
            {outsourcingServiceOfferings.map((service, index) => (
              <div
                key={index}
                className={`group flex flex-col lg:flex-row items-center gap-12 p-10 rounded-3xl transition-all duration-500 hover:shadow-2xl ${
                  index % 2 === 0
                    ? "bg-gradient-to-r from-green-50 to-emerald-50 lg:flex-row"
                    : "bg-gradient-to-r from-blue-50 to-indigo-50 lg:flex-row-reverse"
                }`}
              >
                <div className="flex-1 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                        index % 2 === 0 ? "bg-green-200" : "bg-blue-200"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg ${
                          index % 2 === 0 ? "bg-green-600" : "bg-blue-600"
                        }`}
                      ></div>
                    </div>
                    <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                      Service {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>
                  <h3
                    className={`text-3xl font-bold mb-4 group-hover:scale-105 transition-transform ${
                      index % 2 === 0 ? "text-green-800" : "text-blue-800"
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {service.description}
                  </p>
                  <button
                    className={`mt-6 px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                      index % 2 === 0
                        ? "bg-green-600 text-white hover:bg-green-700 hover:shadow-lg"
                        : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg"
                    }`}
                  >
                    Learn More
                  </button>
                </div>
                <div className="flex-shrink-0">
                  <div
                    className={`w-64 h-48 rounded-2xl ${
                      index % 2 === 0
                        ? "bg-gradient-to-br from-green-200 to-emerald-300"
                        : "bg-gradient-to-br from-blue-200 to-indigo-300"
                    } flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
                  >
                    <div
                      className={`w-32 h-32 rounded-xl ${
                        index % 2 === 0 ? "bg-green-400" : "bg-blue-400"
                      } opacity-60`}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-gray-900 via-gray-800 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/20 to-blue-900/20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Partner With Us for Outsourcing?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experience the competitive advantage of strategic outsourcing
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="w-10 h-10 bg-white rounded-lg opacity-90"></div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Cost Optimization
              </h3>
              <p className="text-gray-300">
                Reduce operational costs by 40-70% without compromising quality
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="w-10 h-10 bg-white rounded-lg opacity-90"></div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Global Expertise
              </h3>
              <p className="text-gray-300">
                Access specialized skills and knowledge from worldwide talent
                pools
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="w-10 h-10 bg-white rounded-lg opacity-90"></div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Scalable Operations
              </h3>
              <p className="text-gray-300">
                Scale resources up or down based on business demands instantly
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="w-10 h-10 bg-white rounded-lg opacity-90"></div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Risk Mitigation
              </h3>
              <p className="text-gray-300">
                Distribute operational risks across multiple partners and
                regions
              </p>
            </div>
          </div>
        </div>
      </section>

      <TechStacks />
      <IndustriesGrid />

      <DaynmicProcessTimeline
        id="outsourcing-process"
        title="Our Strategic Outsourcing Process"
        description="A comprehensive methodology to ensure successful outsourcing implementation and long-term partnership success."
        processes={outsourcingProcesses}
      />
      <BusinessCardsCarousel />
      <ClientTestimonials />
      <FAQSection />
    </div>
  );
};

export default page;
