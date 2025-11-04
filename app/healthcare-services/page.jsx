"use client";
import React from "react";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import ConsultingServices from "@/components/ui/shared/ConsultingServices";
import IndustryShowcase from "@/components/ui/IndustryShowcase";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import EnquirySection from "@/components/ui/EnquirySection";

const page = () => {
  const healthcareProcesses = [
    {
      title: "Healthcare Needs Assessment",
      description:
        "We analyze your healthcare organization's current systems, workflows, and requirements to identify opportunities for digital transformation.",
    },
    {
      title: "Solution Design & Planning",
      description:
        "We create comprehensive healthcare technology solutions tailored to your specific needs, ensuring compliance and scalability.",
    },
    {
      title: "System Integration & Development",
      description:
        "We implement cutting-edge healthcare technologies while ensuring seamless integration with existing medical systems and workflows.",
    },
    {
      title: "Staff Training & Adoption",
      description:
        "We provide specialized training for healthcare professionals to ensure smooth adoption of new technologies and improved patient care.",
    },
    {
      title: "Compliance & Security Implementation",
      description:
        "We ensure all solutions meet healthcare regulations (HIPAA, HL7, FHIR) and implement robust security measures to protect patient data.",
    },
    {
      title: "Ongoing Support & Optimization",
      description:
        "We provide continuous monitoring, support, and optimization to ensure your healthcare systems deliver optimal performance and patient outcomes.",
    },
  ];

  const advancedHealthcareServices = {
    title: "Advanced Healthcare Technology Solutions",
    subtitle:
      "Transform your healthcare organization with cutting-edge technologies designed to improve patient outcomes, streamline operations, and ensure regulatory compliance.",
    services: [
      {
        title: "Electronic Health Records (EHR) Systems",
        description:
          "Implement comprehensive EHR solutions to digitize patient records, improve care coordination, and enhance clinical decision-making.",
        hasKnowMore: true,
      },
      {
        title: "Telemedicine & Remote Care Platforms",
        description:
          "Deploy advanced telehealth solutions enabling remote consultations, patient monitoring, and virtual care delivery.",
        hasKnowMore: true,
      },
      {
        title: "AI-Powered Medical Diagnostics",
        description:
          "Leverage artificial intelligence for medical imaging analysis, predictive diagnostics, and personalized treatment recommendations.",
        hasKnowMore: true,
      },
      {
        title: "IoT Healthcare Monitoring",
        description:
          "Integrate IoT devices for real-time patient monitoring, asset tracking, and automated health data collection.",
        hasKnowMore: true,
      },
      {
        title: "Healthcare Data Analytics",
        description:
          "Transform healthcare data into actionable insights for population health management, operational efficiency, and clinical outcomes.",
        hasKnowMore: true,
      },
      {
        title: "Blockchain for Healthcare Security",
        description:
          "Implement blockchain solutions for secure patient data sharing, pharmaceutical supply chain tracking, and medical record integrity.",
        hasKnowMore: true,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749110879/healtcare_e5slyj.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Industries", path: "/industries" },
          { text: "Healthcare Services", path: null },
        ]}
        title="Healthcare Technology Services"
        description="Revolutionize healthcare delivery with innovative technology solutions that enhance patient care, improve operational efficiency, and ensure regulatory compliance."
        ctaText="Explore Healthcare Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Healthcare CTA clicked")}
        showTestimonial={false}
      />

      {/* <div className="bg-slate-800">
        <MultiPlatformHero />
      </div> */}

      <ConsultingServices {...advancedHealthcareServices} />
      {/* Extra Banner Section */}
      <div className="bg-slate-800 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Transforming Healthcare Through Innovation
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              We partner with healthcare organizations to deliver
              next-generation technology solutions that improve patient
              outcomes, reduce costs, and drive digital transformation across
              the healthcare ecosystem.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="bg-white/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Patient-Centric Solutions
              </h3>
              <p className="text-blue-100">
                Technology that puts patients first
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Compliance Assured
              </h3>
              <p className="text-blue-100">HIPAA, HL7, and FHIR compliant</p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Rapid Implementation
              </h3>
              <p className="text-blue-100">
                Fast deployment with minimal disruption
              </p>
            </div>
          </div>
        </div>
      </div>
      <DaynmicProcessTimeline
        id="healthcare-process"
        title="Our Healthcare Technology Implementation Process"
        description="A comprehensive methodology for implementing healthcare technology solutions that ensure seamless integration, regulatory compliance, and improved patient care."
        processes={healthcareProcesses}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Healthcare Digital Solutions"
          description="Build secure, scalable, and patient-focused digital healthcare platforms that streamline operations and improve care outcomes."
        />
      </div>
      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
