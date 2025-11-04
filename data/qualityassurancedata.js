export const qualityAssuranceServicesData = {
    id: "quality-assurance-services",
    label: "Quality Assurance Services",
    title: "Comprehensive Quality Assurance Services",
    description: (
        <>
            We ensure <span className="font-semibold text-gray-800">software reliability</span>,{" "}
            <span className="font-semibold text-gray-800">performance</span>, and{" "}
            <span className="font-semibold text-gray-800">user satisfaction</span> by delivering rigorous QA strategies for{" "}
            <span className="font-semibold text-gray-800">web</span>,{" "}
            <span className="font-semibold text-gray-800">mobile</span>, and{" "}
            <span className="font-semibold text-gray-800">enterprise applications</span>.
        </>
    ),
    services: [
        {
            title: "Manual Testing",
            description: "Ensure application functionality aligns with requirements through systematic testing.",
            features: [
                "Functional and regression testing",
                "Exploratory and smoke testing",
                "Cross-browser and cross-device validation",
            ],
        },
        {
            title: "Test Planning & Strategy",
            description: "Define detailed test strategies to ensure optimal coverage and quality.",
            features: [
                "Requirement analysis and risk assessment",
                "Test case and checklist creation",
                "Traceability matrix and planning",
            ],
        },
        {
            title: "Performance Testing",
            description: "Assess responsiveness, stability, and scalability under various load conditions.",
            features: [
                "Load, stress, and spike testing",
                "Bottleneck identification and tuning",
                "Benchmarking and SLA verification",
            ],
        },
        {
            title: "Security Testing",
            description: "Protect applications from vulnerabilities and ensure compliance.",
            features: [
                "Vulnerability scanning",
                "Penetration testing",
                "Authentication and session management",
            ],
        },
        {
            title: "Mobile App Testing",
            description: "Deliver seamless mobile experiences with device-specific testing.",
            features: [
                "iOS and Android testing",
                "UI/UX consistency across screen sizes",
                "Battery, performance, and interrupt testing",
            ],
        },
        {
            title: "Accessibility Testing",
            description: "Ensure inclusivity by verifying compliance with accessibility standards.",
            features: [
                "WCAG 2.1 and ADA compliance",
                "Screen reader and keyboard navigation testing",
                "Contrast and focus validation",
            ],
        },
        {
            title: "Integration Testing",
            description: "Verify modules work harmoniously as a unified system.",
            features: [
                "API and service integration tests",
                "Data flow validation",
                "Third-party system compatibility",
            ],
        },
        {
            title: "User Acceptance Testing (UAT)",
            description: "Validate software meets business needs and user expectations.",
            features: [
                "Scenario-based testing",
                "End-user validation and feedback",
                "Defect triaging and resolution",
            ],
        },
        {
            title: "QA Consulting",
            description: "Provide expert QA guidance to elevate your quality processes.",
            features: [
                "Process audits and gap analysis",
                "Toolchain evaluation and recommendations",
                "QA training and mentorship",
            ],
        },
    ],
};


export const qualityAssuranceSuccessData = {
    id: "qa-success",
    label: "Ensuring Success",
    title: "Ensuring QA Success",
    description:
        "Our structured QA approach guarantees reliable, secure, and high-performing applications that meet business goals and user expectations.",
    processes: [
        {
            icon: "search",
            title: "Requirement Analysis",
            description:
                "Understand business goals, user needs, and system behavior before designing test strategies.",
            features: [
                "Requirement and spec review",
                "Risk-based prioritization",
                "Test coverage planning",
            ],
        },
        {
            icon: "layout",
            title: "Test Planning & Design",
            description:
                "Strategically plan and design comprehensive test cases for functional and non-functional aspects.",
            features: [
                "Test case design and traceability",
                "Scenario and use case coverage",
                "Acceptance criteria alignment",
            ],
        },
        {
            icon: "pen-tool",
            title: "Execution & Reporting",
            description:
                "Execute tests manually or automatically, log bugs, and provide clear reporting.",
            features: [
                "Defect logging and severity classification",
                "Test cycle execution tracking",
                "Detailed QA reports and insights",
            ],
        },
        {
            icon: "eye",
            title: "Review & Feedback",
            description:
                "Continuously gather feedback from users, developers, and stakeholders to refine quality.",
            features: [
                "Retrospective reviews",
                "Stakeholder collaboration",
                "Root cause analysis",
            ],
        },
        {
            icon: "send",
            title: "Automation & Optimization",
            description:
                "Automate repeatable tests and optimize testing workflows for scalability.",
            features: [
                "Regression and smoke suite automation",
                "CI/CD test integration",
                "Flaky test handling and maintenance",
            ],
        },
        {
            icon: "trending-up",
            title: "Continuous Improvement",
            description:
                "Leverage analytics, metrics, and retrospectives to continuously enhance QA effectiveness.",
            features: [
                "QA metrics and KPIs",
                "Process refinement",
                "Proactive issue detection",
            ],
        },
    ],
};



export const qualityAssuranceTechStackData = {
    id: "qa-tech-stack",
    label: "Our Tech Stack",
    title: "Quality Assurance Tools & Technologies",
    description:
        "We use industry-leading QA tools to ensure robust, scalable, and maintainable test practices across platforms.",
    categories: [
        {
            title: "Manual Testing Tools",
            technologies: [
                { name: "TestRail", icon: "ClipboardList" },
                { name: "Xray", icon: "FileText" },
                { name: "PractiTest", icon: "CheckCircle" },
                { name: "Zephyr", icon: "FileCheck" },
            ],
        },
        {
            title: "Automation Testing",
            technologies: [
                { name: "Selenium", icon: "Cpu" },
                { name: "Cypress", icon: "Zap" },
                { name: "Playwright", icon: "TerminalSquare" },
                { name: "Appium", icon: "Smartphone" },
            ],
        },
        {
            title: "Performance Testing",
            technologies: [
                { name: "JMeter", icon: "TrendingUp" },
                { name: "k6", icon: "Activity" },
                { name: "LoadRunner", icon: "BarChart" },
            ],
        },
        {
            title: "Security Testing",
            technologies: [
                { name: "OWASP ZAP", icon: "Shield" },
                { name: "Burp Suite", icon: "ShieldCheck" },
                { name: "SonarQube", icon: "Lock" },
            ],
        },
        {
            title: "Bug Tracking & Collaboration",
            technologies: [
                { name: "Jira", icon: "Bug" },
                { name: "Bugzilla", icon: "AlertTriangle" },
                { name: "MantisBT", icon: "Info" },
                { name: "Notion", icon: "FileText" },
            ],
        },
        {
            title: "CI/CD & DevOps Integration",
            technologies: [
                { name: "Jenkins", icon: "Server" },
                { name: "GitHub Actions", icon: "GitBranch" },
                { name: "CircleCI", icon: "RefreshCw" },
            ],
        },
    ],
};
