
export const performanceTestingExpertiseData = {
    id: "performance-testing-services",
    label: "Performance Testing Services",
    title: "Our Performance Testing Services",
    description: (
        <>
            We provide comprehensive performance testing services —
            from <span className="font-semibold text-gray-800">load and stress testing</span> to{" "}
            <span className="font-semibold text-gray-800">scalability analysis</span> and{" "}
            <span className="font-semibold text-gray-800">optimization strategies</span>.
        </>
    ),
    services: [
        {
            title: "Load Testing",
            description: "Assess system performance under expected user loads to ensure reliability.",
            features: [
                "Simulated user load scenarios",
                "Identification of performance bottlenecks",
                "Capacity planning for peak traffic",
            ],
        },
        {
            title: "Stress Testing",
            description: "Evaluate system behavior under extreme conditions to determine breaking points.",
            features: [
                "Testing beyond normal operational capacity",
                "Failure mode and recovery analysis",
                "System resilience assessment",
            ],
        },
        {
            title: "Scalability Testing",
            description: "Analyze system ability to scale with increased demand or resources.",
            features: [
                "Horizontal and vertical scaling evaluation",
                "Resource utilization analysis",
                "Performance optimization recommendations",
            ],
        },
        {
            title: "Endurance Testing",
            description: "Ensure system stability over prolonged periods of operation.",
            features: [
                "Long-duration performance monitoring",
                "Memory leak detection",
                "System degradation analysis",
            ],
        },
        {
            title: "Spike Testing",
            description: "Test system response to sudden spikes in user traffic or load.",
            features: [
                "Sudden load surge simulation",
                "Response time and recovery analysis",
                "Infrastructure robustness evaluation",
            ],
        },
        {
            title: "Performance Benchmarking",
            description: "Establish performance baselines and compare against industry standards.",
            features: [
                "Baseline performance metrics establishment",
                "Competitor performance benchmarking",
                "Continuous performance monitoring",
            ],
        },
        {
            title: "Performance Test Automation",
            description: "Automate performance testing for faster and repeatable results.",
            features: [
                "Automated test script development",
                "Integration with CI/CD pipelines",
                "Real-time performance reporting",
            ],
        },
        {
            title: "Cloud Performance Testing",
            description: "Optimize performance for cloud-based applications and infrastructure.",
            features: [
                "Cloud-specific load and scalability testing",
                "Cost optimization for cloud resources",
                "Multi-region performance analysis",
            ],
        },
        {
            title: "Performance Test Consulting",
            description: "Provide expert guidance on performance testing strategies and tools.",
            features: [
                "Tool and framework selection",
                "Customized testing strategy development",
                "Performance test environment setup",
            ],
        },
        {
            title: "Performance Monitoring & Optimization",
            description: "Continuously monitor and enhance system performance post-deployment.",
            features: [
                "Real-time performance dashboards",
                "Proactive bottleneck resolution",
                "Ongoing optimization recommendations",
            ],
        },
    ],
};



export const performanceTestingSuccessData = {
    id: "performance-success",
    label: "Ensuring Success",
    title: "Ensuring Performance Testing Success",
    description:
        "Our performance testing strategies ensure your applications remain fast, stable, and reliable under load and stress conditions.",
    processes: [
        {
            icon: "search",
            title: "Requirement Gathering",
            description:
                "Identify performance objectives, SLAs, and critical user journeys to define success metrics.",
            features: [
                "Load requirements analysis",
                "User behavior modeling",
                "SLA & threshold definitions",
            ],
        },
        {
            icon: "layout",
            title: "Test Design & Planning",
            description:
                "Design realistic performance scenarios, plan test environments, and prepare datasets.",
            features: [
                "Test data and user distribution setup",
                "Load/stress/spike testing strategies",
                "Environment provisioning",
            ],
        },
        {
            icon: "zap",
            title: "Test Execution",
            description:
                "Execute tests simulating real-world traffic using automated tools under controlled conditions.",
            features: [
                "Concurrent user simulation",
                "Throughput and response monitoring",
                "Resource consumption tracking",
            ],
        },
        {
            icon: "bar-chart",
            title: "Bottleneck Identification",
            description:
                "Analyze test results to detect performance bottlenecks, memory leaks, and resource contention.",
            features: [
                "Database and API profiling",
                "GC and memory analysis",
                "Thread and queue inspection",
            ],
        },
        {
            icon: "repeat",
            title: "Optimization & Re-testing",
            description:
                "Collaborate with dev teams to tune systems, fix issues, and validate improvements with re-tests.",
            features: [
                "Code and infra tuning",
                "Caching and CDN strategy reviews",
                "Iterative testing cycles",
            ],
        },
        {
            icon: "trending-up",
            title: "Reporting & Monitoring",
            description:
                "Deliver clear insights with actionable metrics, and set up continuous performance monitoring.",
            features: [
                "Throughput and latency KPIs",
                "Trend and regression reports",
                "APM integration for live monitoring",
            ],
        },
    ],
};



export const performanceTestingTechStackData = {
    id: "performance-tech-stack",
    label: "Our Tech Stack",
    title: "Performance Testing Tools & Technologies",
    description:
        "We leverage modern performance testing tools to evaluate application behavior under various load conditions and optimize for scalability.",
    categories: [
        {
            title: "Load & Stress Testing Tools",
            technologies: [
                { name: "Apache JMeter", icon: "BarChart" },
                { name: "k6", icon: "Activity" },
                { name: "LoadRunner", icon: "Cpu" },
                { name: "Locust", icon: "Users" },
            ],
        },
        {
            title: "Monitoring & APM Tools",
            technologies: [
                { name: "New Relic", icon: "Monitor" },
                { name: "Datadog", icon: "TrendingUp" },
                { name: "Grafana", icon: "BarChart2" },
                { name: "Prometheus", icon: "PieChart" },
            ],
        },
        {
            title: "CI/CD Integration",
            technologies: [
                { name: "Jenkins", icon: "Server" },
                { name: "GitHub Actions", icon: "GitBranch" },
                { name: "GitLab CI", icon: "RefreshCw" },
            ],
        },
        {
            title: "Cloud & Infrastructure",
            technologies: [
                { name: "AWS EC2", icon: "Cloud" },
                { name: "Azure Monitor", icon: "CloudRain" },
                { name: "Google Cloud Ops", icon: "CloudLightning" },
            ],
        },
        {
            title: "Test Management",
            technologies: [
                { name: "TestRail", icon: "ClipboardList" },
                { name: "Zephyr", icon: "FileCheck" },
            ],
        },
    ],
};
