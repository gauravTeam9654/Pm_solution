"use client";

import React from "react";
import {
  Smartphone,
  Globe,
  Code,
  Cloud,
  Layers,
  CheckCircle,
  ShoppingCart,
} from "lucide-react";

const ITProjectSuccessComponent = () => {
  const phases = [
    { icon: "target", title: "Analysis", description: "Gather requirements, define scope, and prevent scope creep." },
    { icon: "resources", title: "Resource Planning", description: "Assemble top experts to build a scalable product." },
    { icon: "dollar", title: "Costing", description: "Generate detailed cost estimates and optimize project expenses." },
    { icon: "warning", title: "Risk Management", description: "Identify potential threats to ensure smooth development and launch." },
    { icon: "refresh", title: "Change Management", description: "Implement structured change management to keep projects on track." },
    { icon: "chart", title: "Success Review", description: "Review KPIs to gauge project health and success." },
    { icon: "document", title: "Project Reporting", description: "Project reporting with detailed performance analysis." },
    { icon: "team", title: "Collaboration", description: "Tools for seamless project collaboration and communication." },
  ];

  const getIcon = (iconType) => {
    const baseProps = { className: "w-8 h-8 text-white" };
    switch (iconType) {
      case "target": return <TargetIcon {...baseProps} />;
      case "resources": return <ResourcesIcon {...baseProps} />;
      case "dollar": return <DollarIcon {...baseProps} />;
      case "warning": return <WarningIcon {...baseProps} />;
      case "refresh": return <RefreshIcon {...baseProps} />;
      case "chart": return <ChartIcon {...baseProps} />;
      case "document": return <DocumentIcon {...baseProps} />;
      case "team": return <TeamIcon {...baseProps} />;
      default: return null;
    }
  };

  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-16 px-4 md:px-8 lg:px-16">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Ensure IT Project Success at Every Step
          </h1>
          <p className="text-gray-700 dark:text-gray-300 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            From consultation to final delivery, ValueCoders ensures every phase of your software development is smooth, strategic, and ROI-driven. Get end-to-end support that keeps your projects on track and within budget.
          </p>
        </div>

        {/* Timeline / Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {phases.map((phase, idx) => (
            <div
              key={idx}
              className="relative bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 rounded-xl shadow-xl p-6 flex flex-col items-start justify-between hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              {/* Icon Circle */}
              <div className="w-16 h-16 bg-slate-400 rounded-full flex items-center justify-center mb-4 shadow-md">
                {getIcon(phase.icon)}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-2">{phase.title}</h3>

              {/* Description */}
              <p className="text-white text-sm md:text-base">{phase.description}</p>

              {/* Decorative bottom line */}
              <span className="absolute bottom-4 left-4 w-12 h-1 bg-yellow-300 rounded-full animate-pulse"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* --- Custom SVG Icons (simplified examples) --- */
const TargetIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const ResourcesIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
    <path d="M20 16V7a2 2 0 00-2-2H6a2 2 0 00-2 2v9M4 16h16M4 16l2-5h12l2 5M9 7h6" />
  </svg>
);

const DollarIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v12M16 10H9.5a2.5 2.5 0 000 5h5a2.5 2.5 0 010 5H8" />
  </svg>
);

const WarningIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
    <path d="M12 9v2m0 4h.01M3.34 16L12 4l8.66 12c.77 1.33-.19 3-1.73 3H5.07c-1.54 0-2.5-1.67-1.73-3z" />
  </svg>
);

const RefreshIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
    <path d="M4 4v5h.58M20 11a8 8 0 00-15.36-2H9M20 20v-5h-.58M4.58 14a8 8 0 0015.36 2H15" />
  </svg>
);

const ChartIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M8 13l2-2 4 4 4-4" />
  </svg>
);

const DocumentIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586l5.414 5.414V19a2 2 0 01-2 2z" />
  </svg>
);

const TeamIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
    <path d="M17 20h5v-2a3 3 0 00-5.36-1.857M7 20H2v-2a3 3 0 015.36-1.857M15 7a3 3 0 11-6 0 3 3 0 016 0zM7 10a2 2 0 11-4 0 2 2 0 014 0zM19 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

export default ITProjectSuccessComponent;
