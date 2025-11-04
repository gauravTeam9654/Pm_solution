export const automatedTestingExpertiseData = {
    id: "automated-testing-expertise",
    label: "Automated Testing Expertise",
    title: "Our Automated Testing Expertise",
    description: (
        <>
            We ensure robust and reliable software through{" "}
            <span className="font-semibold text-gray-800">automated testing</span> techniques for{" "}
            <span className="font-semibold text-gray-800">web</span>,{" "}
            <span className="font-semibold text-gray-800">mobile</span>, and{" "}
            <span className="font-semibold text-gray-800">enterprise applications</span>, optimizing for performance, accuracy, and scalability.
        </>
    ),
    services: [
        {
            title: "Test Strategy & Planning",
            description: "Define clear testing goals, coverage, and approaches.",
            features: [
                "Requirement analysis & risk assessment",
                "Test plan documentation",
                "Tool selection & environment setup",
            ],
        },
        {
            title: "Unit Testing",
            description: "Verify individual components for correctness and reliability.",
            features: [
                "Framework-based test implementation",
                "Code coverage analysis",
                "Continuous integration with test execution",
            ],
        },
        {
            title: "Integration Testing",
            description: "Validate data flow and interaction between components.",
            features: [
                "API and service layer testing",
                "Dependency mocking and stubbing",
                "Automated interface validation",
            ],
        },
        {
            title: "UI Automation Testing",
            description: "Automate end-to-end testing of user interfaces.",
            features: [
                "Cross-browser test automation",
                "Mobile device simulation",
                "Visual regression testing",
            ],
        },
        {
            title: "Performance Testing",
            description: "Assess application responsiveness under load.",
            features: [
                "Load and stress testing",
                "Latency and throughput tracking",
                "Bottleneck analysis and tuning",
            ],
        },
        {
            title: "Security Testing",
            description: "Detect vulnerabilities and ensure secure code behavior.",
            features: [
                "OWASP guideline adherence",
                "Automated vulnerability scanning",
                "Security policy enforcement",
            ],
        },
        {
            title: "Regression Testing",
            description: "Ensure new changes do not break existing functionality.",
            features: [
                "Smoke and sanity test suites",
                "CI-integrated regression pipelines",
                "Automated revalidation of key features",
            ],
        },
        {
            title: "Test Reporting & Analytics",
            description: "Gain insights from automated test runs and results.",
            features: [
                "Test dashboards and metrics",
                "Defect trends and root cause analysis",
                "Test effectiveness reports",
            ],
        },
        {
            title: "Continuous Testing",
            description: "Integrate testing into the CI/CD pipeline for faster releases.",
            features: [
                "Pipeline-based test execution",
                "Early bug detection",
                "Seamless feedback loops for devs",
            ],
        },
    ],
};


export const automatedTestingSuccessData = {
    id: "automated-testing-success",
    label: "Ensuring Success",
    title: "Ensuring Automated Testing Success",
    description:
        "Our end-to-end testing approach ensures reliable, scalable, and high-quality software through automation and best practices.",
    processes: [
        {
            icon: "file-search",
            title: "Requirements Analysis",
            description:
                "Understand business goals and testing scope through detailed analysis.",
            features: [
                "Testable requirement breakdown",
                "Risk-based prioritization",
                "Scope and effort estimation",
            ],
        },
        {
            icon: "code",
            title: "Script Development",
            description:
                "Build maintainable, scalable, and reusable automated scripts.",
            features: [
                "Modular test scripts",
                "Reusable components and functions",
                "Framework-compliant coding",
            ],
        },
        {
            icon: "layers",
            title: "Framework Setup",
            description:
                "Leverage industry-leading frameworks tailored to your stack.",
            features: [
                "Selenium, Cypress, Playwright setup",
                "Page object model implementation",
                "Integration with CI tools",
            ],
        },
        {
            icon: "bar-chart",
            title: "Execution & Monitoring",
            description:
                "Run and monitor tests on multiple environments and devices.",
            features: [
                "Parallel execution setup",
                "Cross-platform testing",
                "Failure detection and screenshots",
            ],
        },
        {
            icon: "clipboard-check",
            title: "Defect Tracking",
            description:
                "Track and manage bugs efficiently using integrated tools.",
            features: [
                "Linking to Jira or TestRail",
                "Priority tagging and SLA tracking",
                "Root cause analysis and assignment",
            ],
        },
        {
            icon: "repeat",
            title: "Continuous Feedback",
            description:
                "Maintain a cycle of test improvement and refinement.",
            features: [
                "Test review sessions",
                "Data-driven updates",
                "Refactoring based on test flakiness",
            ],
        },
    ],
};



export const automatedTestingTechStackData = {
    id: "automated-testing-tech-stack",
    label: "Our Tech Stack",
    title: "Automated Testing Tools & Technologies",
    description:
        "We leverage industry-standard tools for automation, coverage, and efficiency in testing workflows.",
    categories: [
        {
            title: "UI Test Automation",
            technologies: [
                { name: "Selenium", icon: "MonitorPlay" },
                { name: "Cypress", icon: "Monitor" },
                { name: "Playwright", icon: "Rocket" },
                { name: "TestCafe", icon: "Coffee" },
            ],
        },
        {
            title: "API Testing",
            technologies: [
                { name: "Postman", icon: "Send" },
                { name: "REST Assured", icon: "Database" },
                { name: "Insomnia", icon: "Moon" },
                { name: "SoapUI", icon: "Droplet" },
            ],
        },
        {
            title: "Performance Testing",
            technologies: [
                { name: "JMeter", icon: "Activity" },
                { name: "Gatling", icon: "Zap" },
                { name: "k6", icon: "BarChart" },
            ],
        },
        {
            title: "CI/CD & Test Orchestration",
            technologies: [
                { name: "Jenkins", icon: "Box" },
                { name: "GitHub Actions", icon: "Github" },
                { name: "CircleCI", icon: "Circle" },
                { name: "GitLab CI", icon: "Gitlab" },
            ],
        },
        {
            title: "Reporting & Analytics",
            technologies: [
                { name: "Allure", icon: "PieChart" },
                { name: "ExtentReports", icon: "FileBarChart" },
                { name: "TestRail", icon: "ClipboardCheck" },
            ],
        },
    ],
};
