export const appMaintenanceExpertiseData = {
    id: "app-maintenance-expertise",
    label: "App Maintenance Expertise",
    title: "Our App Maintenance Expertise",
    description: (
        <>
            We provide comprehensive maintenance and support for{" "}
            <span className="font-semibold text-gray-800">web applications</span>,{" "}
            <span className="font-semibold text-gray-800">mobile apps</span>, and{" "}
            <span className="font-semibold text-gray-800">enterprise software</span> to ensure
            reliability, performance, and an exceptional user experience.
        </>
    ),
    services: [
        {
            title: "Bug Fixing & Troubleshooting",
            description:
                "Identify and resolve bugs to ensure smooth app functionality across platforms.",
            features: [
                "Cross-browser and cross-device compatibility fixes",
                "Backend and frontend bug resolution",
                "Performance issue diagnostics and solutions",
            ],
        },
        {
            title: "Performance Optimization",
            description:
                "Enhance app speed, scalability, and responsiveness for optimal user satisfaction.",
            features: [
                "Code optimization for faster load times",
                "Database query optimization",
                "Server and API performance tuning",
            ],
        },
        {
            title: "Feature Updates & Enhancements",
            description:
                "Add new features and improve existing ones based on user feedback and trends.",
            features: [
                "UI/UX improvements for better usability",
                "Integration of new APIs and third-party services",
                "Custom feature development",
            ],
        },
        {
            title: "Security Patching & Compliance",
            description:
                "Keep apps secure with regular updates and compliance with industry standards.",
            features: [
                "Security vulnerability patches",
                "Compliance with GDPR, HIPAA, or other regulations",
                "Regular security scans and penetration testing",
            ],
        },
        {
            title: "Version Upgrades",
            description:
                "Update apps to support the latest OS, frameworks, and dependencies.",
            features: [
                "iOS and Android version compatibility updates",
                "Framework and library upgrades (e.g., React, Angular)",
                "Migration to newer technology stacks",
            ],
        },
        {
            title: "Database Maintenance",
            description:
                "Ensure data integrity, backups, and optimal database performance.",
            features: [
                "Database schema updates and migrations",
                "Regular backups and disaster recovery planning",
                "Indexing and query optimization",
            ],
        },
        {
            title: "Cloud Infrastructure Support",
            description:
                "Maintain and optimize cloud-based infrastructure for scalability and reliability.",
            features: [
                "AWS, Azure, or Google Cloud monitoring and updates",
                "Load balancing and auto-scaling adjustments",
                "Cost optimization for cloud resources",
            ],
        },
        {
            title: "User Support & Documentation",
            description:
                "Provide ongoing support and maintain up-to-date documentation for users and developers.",
            features: [
                "Helpdesk and ticketing system support",
                "User and technical documentation updates",
                "Training materials for end-users",
            ],
        },
        {
            title: "Analytics & Monitoring",
            description:
                "Track app performance and user behavior to drive continuous improvement.",
            features: [
                "Real-time performance monitoring (e.g., New Relic, Sentry)",
                "User analytics with tools like Google Analytics",
                "Crash reporting and resolution",
            ],
        },
    ],
};

export const appMaintenanceSuccessData = {
    id: "app-maintenance-success",
    label: "Ensuring Success",
    title: "Ensuring App Maintenance Success",
    description:
        "Our structured maintenance processes and deep technical expertise ensure your web, mobile, and enterprise apps remain secure, performant, and aligned with user needs and industry standards.",
    processes: [
        {
            icon: "clipboard-list",
            title: "Maintenance Requirement Analysis",
            description:
                "Assess app performance, user feedback, and technical needs to plan maintenance.",
            features: [
                "User feedback and issue analysis",
                "Performance and security audits",
                "Maintenance roadmap and prioritization",
            ],
        },
        {
            icon: "puzzle",
            title: "System Health Monitoring",
            description:
                "Monitor apps for performance, errors, and uptime to ensure reliability.",
            features: [
                "Real-time performance and error tracking",
                "Uptime and availability monitoring",
                "Proactive issue detection and alerts",
            ],
        },
        {
            icon: "code",
            title: "Bug Fixing & Optimization",
            description:
                "Resolve issues and optimize code for efficiency and user satisfaction.",
            features: [
                "Frontend and backend bug resolution",
                "Code refactoring for performance",
                "Cross-platform compatibility fixes",
            ],
        },
        {
            icon: "shield-check",
            title: "Security & Compliance Updates",
            description:
                "Apply security patches and ensure compliance with industry standards.",
            features: [
                "Regular security vulnerability patches",
                "Compliance checks (e.g., GDPR, CCPA)",
                "Penetration testing and risk mitigation",
            ],
        },
        {
            icon: "server-cog",
            title: "Infrastructure & Dependency Updates",
            description:
                "Keep infrastructure and dependencies up-to-date for compatibility and performance.",
            features: [
                "Cloud infrastructure maintenance (AWS, Azure)",
                "Framework and library upgrades",
                "OS and device compatibility updates",
            ],
        },
        {
            icon: "activity",
            title: "Continuous Improvement & Support",
            description:
                "Drive ongoing enhancements and provide user support for long-term success.",
            features: [
                "Feature and UI/UX improvements",
                "User support and helpdesk services",
                "Analytics-driven performance enhancements",
            ],
        },
    ],
};

export const appMaintenanceTechStackData = {
    id: "app-maintenance-tech-stack",
    label: "Our Tech Stack",
    title: "App Maintenance Technologies & Tools",
    description:
        "We leverage a robust stack of tools and frameworks to maintain and optimize web, mobile, and enterprise applications, ensuring reliability, performance, and user satisfaction.",
    categories: [
        {
            title: "Programming Languages",
            technologies: [
                { name: "JavaScript", icon: "Code" },
                { name: "TypeScript", icon: "Code" },
                { name: "Python", icon: "Code" },
                { name: "Java", icon: "Code" },
                { name: "Swift", icon: "Code" },
                { name: "Kotlin", icon: "Code" },
            ],
        },
        {
            title: "Frameworks & Libraries",
            technologies: [
                { name: "React", icon: "Framework" },
                { name: "Angular", icon: "Framework" },
                { name: "Vue.js", icon: "Framework" },
                { name: "Node.js", icon: "Framework" },
                { name: "Django", icon: "Framework" },
                { name: "Spring Boot", icon: "Framework" },
            ],
        },
        {
            title: "Monitoring & Analytics",
            technologies: [
                { name: "Sentry", icon: "Eye" },
                { name: "New Relic", icon: "Eye" },
                { name: "Google Analytics", icon: "Chart" },
                { name: "Firebase Crashlytics", icon: "Bug" },
                { name: "Datadog", icon: "Graph" },
            ],
        },
        {
            title: "Cloud Platforms",
            technologies: [
                { name: "AWS", icon: "Server" },
                { name: "Microsoft Azure", icon: "Server" },
                { name: "Google Cloud Platform", icon: "Server" },
                { name: "Heroku", icon: "Server" },
            ],
        },
        {
            title: "Databases",
            technologies: [
                { name: "PostgreSQL", icon: "Database" },
                { name: "MySQL", icon: "Database" },
                { name: "MongoDB", icon: "Database" },
                { name: "Redis", icon: "Database" },
            ],
        },
    ],
};