export const aiConsultingExpertiseData = {
    id: "ai-consulting-expertise",
    label: "AI Consulting Expertise",
    title: "Our AI Consulting Expertise",
    description: (
        <>
            We provide strategic AI consulting services —
            from <span className="font-semibold text-gray-800">AI strategy and roadmapping</span> to{" "}
            <span className="font-semibold text-gray-800">technology selection</span> and{" "}
            <span className="font-semibold text-gray-800">ethical AI implementation</span>.
        </>
    ),
    services: [
        {
            title: "AI Strategy Development",
            description: "Craft tailored AI strategies aligned with business goals and industry trends.",
            features: [
                "Business case analysis and ROI assessment",
                "AI opportunity identification",
                "Roadmap creation for AI adoption",
            ],
        },
        {
            title: "Technology Assessment & Selection",
            description: "Evaluate and recommend AI tools and platforms for your needs.",
            features: [
                "Vendor and framework evaluation",
                "Proof-of-concept (PoC) development",
                "Cost-benefit analysis of AI solutions",
            ],
        },
        {
            title: "AI Implementation Planning",
            description: "Design actionable plans for seamless AI integration into existing systems.",
            features: [
                "System architecture and integration planning",
                "Data strategy and pipeline design",
                "Change management and stakeholder alignment",
            ],
        },
        {
            title: "Ethical AI & Governance",
            description: "Ensure responsible AI adoption with focus on ethics and compliance.",
            features: [
                "Bias detection and mitigation strategies",
                "AI governance framework development",
                "Compliance with regulatory standards (e.g., GDPR, AI Act)",
            ],
        },
        {
            title: "Enterprise AI Transformation",
            description: "Guide organizations through end-to-end AI-driven digital transformation.",
            features: [
                "Integration with ERP, CRM, and legacy systems",
                "Scalability and performance optimization",
                "Employee training and upskilling programs",
            ],
        },
        {
            title: "AI Performance Optimization",
            description: "Enhance existing AI systems for improved accuracy and efficiency.",
            features: [
                "Model performance auditing and tuning",
                "Data quality and pipeline optimization",
                "Cost optimization for cloud-based AI",
            ],
        },
        {
            title: "AI Readiness Assessment",
            description: "Evaluate organizational readiness for AI adoption and scalability.",
            features: [
                "Data infrastructure and maturity assessment",
                "Technology stack and skill gap analysis",
                "Recommendations for AI readiness",
            ],
        },
        {
            title: "AI Use Case Identification",
            description: "Identify high-impact AI use cases tailored to your industry.",
            features: [
                "Industry-specific opportunity analysis",
                "Competitor benchmarking and market research",
                "Prioritization of AI initiatives",
            ],
        },
        {
            title: "AI Vendor Management",
            description: "Support selection and management of third-party AI vendors and tools.",
            features: [
                "Vendor contract and SLA negotiation",
                "Integration of third-party AI APIs and services",
                "Ongoing vendor performance monitoring",
            ],
        },
        {
            title: "AI Training & Workshops",
            description: "Empower teams with knowledge and skills for AI adoption.",
            features: [
                "Customized AI training programs",
                "Workshops on AI tools and frameworks",
                "Executive briefings on AI strategy",
            ],
        },
    ],
};

export const aiConsultingSuccessData = {
    id: "ai-consulting-success",
    label: "Ensuring Success",
    title: "Ensuring AI Consulting Success",
    description:
        "We follow a structured consulting process, leveraging industry expertise to deliver strategic, actionable, and ethical AI solutions that drive business success.",
    processes: [
        {
            icon: "clipboard-list",
            title: "Discovery & Needs Assessment",
            description:
                "Understand business goals, challenges, and AI readiness.",
            features: [
                "Stakeholder interviews and workshops",
                "Current state analysis (data, tech, processes)",
                "Defining success metrics and KPIs",
            ],
        },
        {
            icon: "pencil-ruler",
            title: "Strategy & Roadmap Design",
            description:
                "Develop a tailored AI strategy and implementation roadmap.",
            features: [
                "Use case prioritization and feasibility studies",
                "Technology and vendor recommendations",
                "Phased roadmap with milestones",
            ],
        },
        {
            icon: "code",
            title: "Proof-of-Concept Development",
            description:
                "Build and test AI prototypes to validate strategies and solutions.",
            features: [
                "Rapid PoC development and iteration",
                "Stakeholder feedback and validation",
                "Performance and scalability evaluation",
            ],
        },
        {
            icon: "shield-check",
            title: "Risk Assessment & Compliance",
            description:
                "Ensure ethical AI adoption and regulatory compliance.",
            features: [
                "Bias, fairness, and privacy audits",
                "Regulatory compliance checks (e.g., GDPR, CCPA)",
                "Risk mitigation strategies",
            ],
        },
        {
            icon: "rocket",
            title: "Implementation & Integration",
            description:
                "Support seamless AI solution deployment and system integration.",
            features: [
                "Integration with existing systems and workflows",
                "Change management and training support",
                "Pilot testing and phased rollouts",
            ],
        },
        {
            icon: "activity",
            title: "Monitoring & Continuous Improvement",
            description:
                "Provide ongoing support to optimize AI initiatives and measure impact.",
            features: [
                "Performance tracking and KPI monitoring",
                "Continuous improvement recommendations",
                "Post-implementation support and advisory",
            ],
        },
    ],
};

export const aiConsultingTechStackData = {
    id: "ai-consulting-tech-stack",
    label: "Our Tech Stack",
    title: "Technologies & Frameworks We Consult On",
    description:
        "We provide expertise on a wide range of AI technologies, frameworks, and tools to guide organizations in building robust and scalable AI solutions.",
    categories: [
        {
            title: "AI Frameworks",
            technologies: [
                { name: "TensorFlow", icon: "AI" },
                { name: "PyTorch", icon: "AI" },
                { name: "Hugging Face Transformers", icon: "AI" },
                { name: "Scikit-learn", icon: "AI" },
                { name: "ONNX", icon: "AI" },
            ],
        },
        {
            title: "Data Processing & Analytics",
            technologies: [
                { name: "Pandas", icon: "Database" },
                { name: "NumPy", icon: "Database" },
                { name: "Apache Spark", icon: "Database" },
                { name: "Dask", icon: "Database" },
            ],
        },
        {
            title: "Backend & APIs",
            technologies: [
                { name: "FastAPI", icon: "Server" },
                { name: "Flask", icon: "Server" },
                { name: "Django", icon: "Server" },
                { name: "Node.js", icon: "Server" },
            ],
        },
        {
            title: "Cloud AI Platforms",
            technologies: [
                { name: "AWS SageMaker", icon: "Cloud" },
                { name: "Google Cloud AI Platform", icon: "Cloud" },
                { name: "Azure Machine Learning", icon: "Cloud" },
                { name: "IBM Watson", icon: "Cloud" },
            ],
        },
        {
            title: "DevOps & Deployment",
            technologies: [
                { name: "Docker", icon: "Settings" },
                { name: "Kubernetes", icon: "Settings" },
                { name: "MLflow", icon: "Settings" },
                { name: "Airflow", icon: "Settings" },
            ],
        },
    ],
};