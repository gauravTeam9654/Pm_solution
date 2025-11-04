"use client";
import HiringHeroSection from "@/components/ui/shared/HiringHeroSection";
import TechStacks from "@/components/ui/TechStacks";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import FAQSection from "@/components/ui/FAQSection";

const projectStats = [
  { number: "500+", label: "Projects Delivered" },
  { number: "24hrs", label: "Response Time" },
  { number: "95%", label: "On-Time Delivery Rate" },
];

const projectFeatures = [
  {
    title: "Expert Project Leadership",
    description:
      "Certified PMP and Scrum Masters with proven track records in delivering complex projects.",
  },
  {
    title: "Agile & Waterfall Methodologies",
    description:
      "Flexible approach using the most suitable methodology for your project requirements.",
  },
  {
    title: "End-to-End Project Oversight",
    description:
      "Complete project lifecycle management from initiation to closure and beyond.",
  },
];

const projectManagementProcesses = [
  {
    title: "Project Initiation & Planning",
    description:
      "Define project scope, objectives, stakeholders, and create comprehensive project plans with timelines.",
  },
  {
    title: "Resource Allocation & Team Setup",
    description:
      "Assemble the right team, allocate resources efficiently, and establish clear roles and responsibilities.",
  },
  {
    title: "Execution & Monitoring",
    description:
      "Implement project plans while continuously monitoring progress, budget, and quality metrics.",
  },
  {
    title: "Risk Management & Mitigation",
    description:
      "Identify potential risks early and implement strategies to minimize impact on project success.",
  },
  {
    title: "Quality Control & Testing",
    description:
      "Ensure deliverables meet quality standards through systematic reviews and testing phases.",
  },
  {
    title: "Project Closure & Documentation",
    description:
      "Complete project deliverables, conduct post-project reviews, and document lessons learned.",
  },
];

const pmServiceOfferings = [
  {
    title: "Dedicated Project Manager",
    description:
      "Get a certified project manager exclusively for your project who will oversee all aspects from planning to delivery. Our PMs are experienced in managing budgets up to $5M, coordinating cross-functional teams of 20+ members, and ensuring adherence to industry best practices. They provide daily standups, weekly progress reports, risk assessments, and maintain transparent communication with all stakeholders throughout the project lifecycle.",
  },
  {
    title: "Agile Project Management",
    description:
      "Implement Scrum, Kanban, or hybrid agile methodologies with certified Scrum Masters and Agile coaches. Our approach includes sprint planning, daily standups, retrospectives, and continuous improvement processes. We focus on iterative development, rapid feedback cycles, and adaptive planning to ensure your project responds effectively to changing requirements while maintaining high velocity and quality.",
  },
  {
    title: "Program Management Office (PMO)",
    description:
      "Establish or enhance your PMO with our experienced program managers who standardize processes, implement governance frameworks, and ensure portfolio alignment with business objectives. We provide project portfolio management, resource optimization, methodology standardization, and executive reporting dashboards that give you complete visibility into your organization's project performance and strategic initiatives.",
  },
  {
    title: "Digital Transformation Projects",
    description:
      "Lead complex digital transformation initiatives with specialized PMs who understand technology adoption, change management, and organizational restructuring. From legacy system modernization to cloud migration and process automation, our managers ensure smooth transitions while minimizing business disruption and maximizing ROI through strategic planning and stakeholder engagement.",
  },
  {
    title: "Consulting & Project Audits",
    description:
      "Improve existing project performance with our consulting services and comprehensive project audits. We analyze current processes, identify bottlenecks, assess team productivity, and provide actionable recommendations. Our audits cover budget analysis, timeline assessment, resource utilization, risk evaluation, and quality metrics to help you optimize project outcomes and prevent future issues.",
  },
  {
    title: "Change Management & Training",
    description:
      "Ensure successful project adoption with dedicated change management specialists who develop communication strategies, training programs, and user adoption plans. We help organizations navigate transitions smoothly by addressing resistance, building stakeholder buy-in, creating documentation, and providing ongoing support to ensure long-term project success and sustainable change implementation.",
  },
];

const page = () => {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      <HiringHeroSection
        title="Expert Project Management Services"
        subtitle="Deliver projects on time, within budget, and beyond expectations"
        description="Transform your project outcomes with certified project managers, proven methodologies, and comprehensive oversight. From startup ventures to enterprise initiatives, we ensure your projects succeed."
        primaryButtonText="Get Project Manager"
        primaryButtonLink="#contact"
        secondaryButtonText="View Our Approach"
        secondaryButtonLink="#services"
        imageSrc="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
        imageAlt="Project management team analyzing project timeline and deliverables"
        stats={projectStats}
        features={projectFeatures}
      />

      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">
              PROJECT MANAGEMENT EXCELLENCE
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Project Management Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Choose from our range of specialized project management services
              designed to drive success across industries and project
              complexities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {pmServiceOfferings.slice(0, 3).map((service, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors">
                  <div className="w-6 h-6 bg-blue-600 rounded-md"></div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {pmServiceOfferings.slice(3, 6).map((service, index) => (
              <div
                key={index + 3}
                className="group bg-gradient-to-br from-indigo-50 to-white p-8 rounded-2xl border border-indigo-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-200 transition-colors">
                  <div className="w-6 h-6 bg-indigo-600 rounded-md"></div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-700 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Why Choose Our Project Management Services?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-white rounded-md"></div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Certified Professionals
              </h3>
              <p className="text-blue-100">
                PMP, Scrum Master, and Agile certified project managers
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-white rounded-md"></div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Proven Track Record
              </h3>
              <p className="text-blue-100">
                500+ successful projects across diverse industries
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-white rounded-md"></div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Flexible Methodology
              </h3>
              <p className="text-blue-100">
                Agile, Waterfall, or hybrid approaches tailored to your needs
              </p>
            </div>
          </div>
        </div>
      </section>

      <TechStacks />
      <IndustriesGrid />

      <DaynmicProcessTimeline
        id="project-process"
        title="Our Project Management Methodology"
        description="A proven framework that ensures project success through structured planning, execution, and delivery."
        processes={projectManagementProcesses}
      />
      <BusinessCardsCarousel />
      <ClientTestimonials />
      <FAQSection />
    </div>
  );
};

export default page;
