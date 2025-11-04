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
  const educationProcesses = [
    {
      title: "Educational Systems Assessment",
      description:
        "We evaluate your institution's current systems, workflows, and educational needs to identify opportunities for digital transformation.",
    },
    {
      title: "Solution Design & Planning",
      description:
        "We create tailored educational technology solutions to enhance learning experiences, streamline operations, and meet institutional goals.",
    },
    {
      title: "System Integration & Development",
      description:
        "We implement advanced educational technologies, ensuring seamless integration with existing learning management systems and administrative platforms.",
    },
    {
      title: "Educator & Staff Training",
      description:
        "We provide specialized training for educators and staff to ensure smooth adoption of new technologies and improved teaching outcomes.",
    },
    {
      title: "Compliance & Security Implementation",
      description:
        "We ensure all solutions comply with education regulations (e.g., FERPA, GDPR) and implement robust security measures to protect student data.",
    },
    {
      title: "Ongoing Support & Optimization",
      description:
        "We provide continuous monitoring, support, and optimization to ensure your educational systems deliver optimal performance and learning outcomes.",
    },
  ];

  const advancedEducationServices = {
    title: "Advanced Educational Technology Solutions",
    subtitle:
      "Transform your educational institution with cutting-edge technologies designed to enhance learning experiences, streamline operations, and ensure regulatory compliance.",
    services: [
      {
        title: "Learning Management Systems (LMS)",
        description:
          "Implement robust LMS platforms to deliver online courses, manage student progress, and facilitate interactive learning experiences.",
        hasKnowMore: true,
      },
      {
        title: "Virtual Classroom Platforms",
        description:
          "Deploy advanced virtual learning solutions for remote and hybrid education, enabling interactive classes and student engagement.",
        hasKnowMore: true,
      },
      {
        title: "AI-Powered Learning Analytics",
        description:
          "Leverage artificial intelligence to analyze student performance, personalize learning paths, and predict academic outcomes.",
        hasKnowMore: true,
      },
      {
        title: "Digital Content Creation Tools",
        description:
          "Integrate tools for creating interactive digital textbooks, assessments, and multimedia content to enhance curriculum delivery.",
        hasKnowMore: true,
      },
      {
        title: "Student Information Systems",
        description:
          "Develop comprehensive systems to manage student records, enrollment, and administrative tasks with efficiency and accuracy.",
        hasKnowMore: true,
      },
      {
        title: "Accessibility & Inclusion Solutions",
        description:
          "Implement technologies to ensure equitable access to education, including tools for students with diverse learning needs.",
        hasKnowMore: true,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749110849/educationtech_ndibqy.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Industries", path: "/industries" },
          { text: "Education Services", path: null },
        ]}
        title="Educational Technology Services"
        description="Revolutionize education with innovative technology solutions that enhance learning experiences, streamline administrative processes, and ensure regulatory compliance."
        ctaText="Explore Education Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Education CTA clicked")}
        showTestimonial={false}
      />

      {/* <div className="bg-slate-800">
        <MultiPlatformHero />
      </div> */}

      <ConsultingServices {...advancedEducationServices} />
      {/* Extra Banner Section */}
      <div className="bg-slate-800 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Transforming Education Through Innovation
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              We partner with educational institutions to deliver
              next-generation technology solutions that enhance student
              engagement, optimize operations, and drive digital transformation
              across the education ecosystem.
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
                Student-Centric Solutions
              </h3>
              <p className="text-blue-100">
                Technology that prioritizes learner needs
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
              <p className="text-blue-100">FERPA and GDPR compliant</p>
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
        id="education-process"
        title="Our Educational Technology Implementation Process"
        description="A comprehensive methodology for implementing educational technology solutions that ensure seamless integration, regulatory compliance, and enhanced learning outcomes."
        processes={educationProcesses}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Education Digital Solutions"
          description="Empower learners and educators with scalable digital platforms that support virtual classrooms, content delivery, and personalized learning experiences."
        />
      </div>
      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
