"use client";
import HiringHeroSection from "@/components/ui/shared/HiringHeroSection";
import TechStacks from "@/components/ui/TechStacks";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import FAQSection from "@/components/ui/FAQSection";

const teamStats = [
  { number: "600+", label: "Expert Developers" },
  { number: "72hrs", label: "Team Onboarding Time" },
  { number: "97%", label: "Client Satisfaction Rate" },
];

const teamFeatures = [
  {
    title: "Elite Talent Pool",
    description:
      "Access top-tier developers, designers, and specialists rigorously vetted for expertise.",
  },
  {
    title: "Custom Team Solutions",
    description:
      "Build tailored teams or hire individual specialists to match your project needs.",
  },
  {
    title: "Agile Collaboration",
    description:
      "Our teams integrate seamlessly with your workflows for efficient project delivery.",
  },
];

const developmentProcesses = [
  {
    title: "Requirement Analysis",
    description:
      "Understand your project needs to assemble the perfect team and strategy.",
  },
  {
    title: "Team Assembly",
    description:
      "Select and onboard specialized developers, designers, or full teams for your project.",
  },
  {
    title: "Agile Development",
    description:
      "Implement iterative development cycles to ensure flexibility and quality.",
  },
  {
    title: "Quality Assurance",
    description:
      "Conduct thorough testing to deliver bug-free, high-performance solutions.",
  },
  {
    title: "Deployment & Support",
    description:
      "Launch your project seamlessly with ongoing support and maintenance.",
  },
  {
    title: "Continuous Improvement",
    description:
      "Iterate and enhance based on feedback and evolving project requirements.",
  },
];

const serviceOfferings = [
  {
    title: "Hire a Full Development Team",
    description:
      "Assemble a full-fledged, cross-functional team tailored to your project's unique needs. This includes experienced frontend and backend developers, UI/UX designers, QA engineers, and seasoned project managers. From conceptualization to deployment, our team ensures end-to-end delivery, agile collaboration, continuous communication, and a streamlined workflow that aligns with your business objectives and deadlines.",
  },
  {
    title: "Hire Specific Developers",
    description:
      "Get access to highly skilled individual developers — whether you need frontend experts proficient in React or Angular, backend engineers experienced in Node.js, Python, or PHP, or full-stack developers who can handle both. Our professionals integrate seamlessly with your team and contribute high-quality, scalable, and maintainable code that meets your specific technical goals.",
  },
  {
    title: "UI/UX Designers",
    description:
      "Engage creative and strategic UI/UX designers who focus on user-centered design to deliver intuitive, elegant, and accessible interfaces. Using tools like Figma, Sketch, and Adobe XD, our designers conduct user research, create wireframes and prototypes, and craft seamless digital experiences that captivate users and increase engagement.",
  },
  {
    title: "Project Managers",
    description:
      "Ensure your project remains on schedule and within scope by employing experienced project managers. Our PMs are proficient in Agile, Scrum, and Waterfall methodologies. They oversee team coordination, manage stakeholder communication, prioritize tasks, mitigate risks, and drive the project forward with transparency and accountability.",
  },
  {
    title: "QA & Testing Specialists",
    description:
      "Maintain the highest level of software quality with our dedicated QA engineers and testing experts. They conduct automated and manual testing across functional, regression, performance, security, and usability areas. With thorough test plans, bug tracking, and continuous integration tools, we ensure your application is reliable, scalable, and user-ready.",
  },
  {
    title: "DevOps & Cloud Engineers",
    description:
      "Optimize your infrastructure and streamline deployments with our DevOps and cloud specialists. From CI/CD pipeline implementation to cloud migration and containerization (Docker, Kubernetes), our engineers ensure high availability, automation, scalability, and performance. We work with AWS, Azure, and GCP to deliver secure, robust cloud-native solutions.",
  },
];

const page = () => {
  return (
    <div>
      <HiringHeroSection
        title="Build Your Dream Development Team"
        subtitle="Hire expert developers, designers, and full teams to bring your vision to life"
        description="We provide top-tier, pre-vetted professionals who integrate seamlessly with your workflows. Hire individual specialists or complete teams tailored to your project needs."
        primaryButtonText="Start Building Your Team"
        primaryButtonLink="#contact"
        secondaryButtonText="Explore Our Services"
        secondaryButtonLink="#services"
        imageSrc="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
        imageAlt="Collaborative development team working on a project"
        stats={teamStats}
        features={teamFeatures}
      />
      <section id="services" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Our Development Team Services
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our flexible hiring options designed to meet your
              project’s unique requirements with precision and professionalism.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {serviceOfferings.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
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
      <TechStacks />
      <IndustriesGrid />

      <DaynmicProcessTimeline
        id="development-process"
        title="Our Development Process"
        description="A streamlined process to deliver high-quality solutions tailored to your needs."
        processes={developmentProcesses}
      />
      <BusinessCardsCarousel />
      <ClientTestimonials />
      <FAQSection />
    </div>
  );
};

export default page;
