export const softwareExpertiseData = {
    id: "software-development-expertise",
    label: "Software Development Expertise",
    title: "Our Software Development Expertise",
    description: (
        <>
            We build robust, scalable, and high-performance software solutions — from{" "}
            <span className="font-semibold text-gray-800">custom applications</span> and{" "}
            <span className="font-semibold text-gray-800">enterprise systems</span> to{" "}
            <span className="font-semibold text-gray-800">cloud-native platforms</span> and
            integration services.
        </>
    ),
    services: [
        {
            title: "Custom Software Development",
            description: "Tailor-made software to meet your unique business requirements.",
            features: [
                "End-to-end web and mobile applications",
                "Cross-platform desktop applications",
                "Agile development methodology",
            ],
            // link: "https://example.com/custom-software"
        },
        {
            title: "Web Application Development",
            description: "Modern web apps built with performance, UX, and scalability in mind.",
            features: [
                "React, Angular, and Vue.js frontends",
                "Node.js, Django, Laravel, and ASP.NET backends",
                "Progressive Web Applications (PWA)",
            ],
            link: "/web-app-development-services"
        },
        {
            title: "Mobile App Development",
            description: "Native and hybrid apps for iOS and Android platforms.",
            features: [
                "Swift, Kotlin, and Flutter development",
                "Cross-platform tools like React Native",
                "App store deployment and maintenance",
            ],
            link: "/mobile-app-development-services"
        },
        {
            title: "Cloud Solutions & DevOps",
            description: "Build, deploy, and scale on modern cloud infrastructure.",
            features: [
                "AWS, Azure, and Google Cloud integration",
                "CI/CD pipelines, Docker, and Kubernetes",
                "Cloud-native app architecture",
            ],
            link: "/devops-services"
        },
        {
            title: "Software Integration Services",
            description: "Seamless integration with APIs, third-party systems, and legacy apps.",
            features: [
                "REST, GraphQL, and SOAP integrations",
                "ERP, CRM, and payment gateway integration",
                "Data synchronization and middleware development",
            ]
        },
        {
            title: "UI/UX Design",
            description: "User-first interfaces that deliver clarity, engagement, and accessibility.",
            features: [
                "Wireframing and prototyping",
                "Responsive and adaptive UI",
                "Design systems and style guides",
            ],

            link: "/ui-ux-design-services"
        },
        {
            title: "QA & Software Testing",
            description: "End-to-end quality assurance and automated testing solutions.",
            features: [
                "Unit, integration, and end-to-end testing",
                "Manual and automated QA processes",
                "Performance and usability testing",
            ]
        },
        {
            title: "Enterprise Software Solutions",
            description: "Robust systems for managing complex enterprise operations.",
            features: [
                "Custom ERP, CRM, and SCM systems",
                "Enterprise integration and automation",
                "High availability and security",
            ]
        },
        {
            title: "Software Consulting & Strategy",
            description: "Technical guidance to shape your product’s future.",
            features: [
                "Feasibility and risk assessment",
                "Architecture and technology stack selection",
                "MVP planning and product roadmapping",
            ]
        },
        {
            title: "Ongoing Support & Maintenance",
            description: "Continuous enhancements to keep your software up-to-date and secure.",
            features: [
                "Bug fixes and performance optimization",
                "Version upgrades and patch management",
                "24/7 monitoring and support",
            ]
        }
    ]
};




export const softwareSuccessData = {
    id: "software-development-success",
    label: "Ensuring Success",
    title: "Ensuring Software Project Success",
    description:
        "We follow proven methodologies and modern practices to ensure the successful delivery of scalable and high-quality software tailored to your goals.",
    processes: [
        {
            icon: "clipboard-list",
            title: "Requirements Gathering & Planning",
            description: "Understanding your vision and setting a solid foundation.",
            features: [
                "Stakeholder interviews and workshops",
                "Business logic and use case modeling",
                "Timeline and resource planning",
            ],
        },
        {
            icon: "puzzle",
            title: "System Architecture & Design",
            description:
                "Designing flexible, secure, and scalable architecture tailored to your needs.",
            features: [
                "Microservices and monolithic architecture",
                "Database schema and API planning",
                "UI/UX wireframes and workflows",
            ],
        },
        {
            icon: "code",
            title: "Development & Implementation",
            description:
                "Writing clean, maintainable, and well-documented code with agile delivery.",
            features: [
                "Agile sprints and iterative releases",
                "Git-based collaboration and code reviews",
                "Modular and test-driven development",
            ],
        },
        {
            icon: "shield-check",
            title: "Testing & Quality Assurance",
            description: "Ensuring every feature works seamlessly and securely.",
            features: [
                "Unit, integration, and system testing",
                "Manual and automated test coverage",
                "Security and performance testing",
            ],
        },
        {
            icon: "server-cog",
            title: "Deployment & Go-Live",
            description:
                "Smooth launch processes with robust deployment practices and rollback options.",
            features: [
                "CI/CD pipelines and automated deployments",
                "Cloud provisioning and configuration",
                "Version control and rollback strategies",
            ],
        },
        {
            icon: "activity",
            title: "Monitoring & Continuous Improvement",
            description: "Real-time monitoring and agile enhancements post-deployment.",
            features: [
                "Performance tracking and error logging",
                "Regular updates and feedback loops",
                "Scalability improvements and refactoring",
            ],
        },
    ],
};

export const softwareTechStackData = {
    id: "software-development-tech-stack",
    label: "Our Tech Stack",
    title: "Technologies & Tools We Use",
    description:
        "We leverage a comprehensive range of technologies and frameworks to deliver high-quality, scalable software tailored to your business needs.",
    categories: [
        {
            title: "Frontend Technologies",
            technologies: [
                { name: "React", icon: "Layout" },
                { name: "Angular", icon: "Layout" },
                { name: "Vue.js", icon: "Layout" },
                { name: "HTML5 & CSS3", icon: "Layout" },
                { name: "SASS & Tailwind", icon: "Layout" },
            ],
        },
        {
            title: "Backend Frameworks",
            technologies: [
                { name: "Node.js", icon: "Server" },
                { name: "Django", icon: "Server" },
                { name: "Laravel", icon: "Server" },
                { name: "ASP.NET Core", icon: "Server" },
                { name: "Spring Boot", icon: "Server" },
            ],
        },
        {
            title: "Mobile Development",
            technologies: [
                { name: "Flutter", icon: "Phone" },
                { name: "React Native", icon: "Phone" },
                { name: "Swift (iOS)", icon: "Phone" },
                { name: "Kotlin (Android)", icon: "Phone" },
            ],
        },
        {
            title: "DevOps & Cloud",
            technologies: [
                { name: "Docker", icon: "Cloud" },
                { name: "Kubernetes", icon: "Cloud" },
                { name: "AWS", icon: "Cloud" },
                { name: "Azure", icon: "Cloud" },
                { name: "Google Cloud", icon: "Cloud" },
            ],
        },
        {
            title: "Databases",
            technologies: [
                { name: "PostgreSQL", icon: "Database" },
                { name: "MySQL", icon: "Database" },
                { name: "MongoDB", icon: "Database" },
                { name: "Redis", icon: "Database" },
                { name: "SQLite", icon: "Database" },
            ],
        },
        {
            title: "Testing Tools",
            technologies: [
                { name: "Jest", icon: "ShieldCheck" },
                { name: "Cypress", icon: "ShieldCheck" },
                { name: "Selenium", icon: "ShieldCheck" },
                { name: "Mocha", icon: "ShieldCheck" },
                { name: "Postman", icon: "Monitor" },
            ],
        },
    ],
};
