// cloudMigrationServicesData.js
export const cloudMigrationServicesData = {
    id: "cloud-migration-services",
    label: "Cloud Migration Services",
    title: "Seamless Cloud Migration Services",
    description: (
        <>
            We help organizations transition smoothly to the cloud with minimal disruption, ensuring scalability,
            security, and cost-efficiency.
        </>
    ),
    services: [
        {
            title: "Cloud Architecture Design",
            description: "Design future-proof cloud architecture aligned with business objectives and growth plans.",
            features: [
                "Cloud-native architecture planning",
                "Security, compliance, and scalability integration",
                "Multi-cloud and hybrid-cloud setups",
            ],
        },
        {
            title: "DevOps Integration",
            description: "Integrate CI/CD pipelines and automate workflows for agile and efficient cloud operations.",
            features: [
                "CI/CD pipeline setup (GitHub Actions, Jenkins)",
                "Infrastructure as Code (Terraform, CloudFormation)",
                "Automation of deployment and scaling",
            ],
        },
        {
            title: "Cloud Security Services",
            description: "Implement enterprise-grade security policies and practices for cloud environments.",
            features: [
                "Identity & Access Management (IAM)",
                "Data encryption and secure backups",
                "Regular audits and vulnerability assessments",
            ],
        },
        {
            title: "Hybrid & Multi-Cloud Strategy",
            description: "Seamless integration and management of multiple cloud environments for maximum flexibility.",
            features: [
                "Workload distribution across clouds",
                "Unified monitoring and governance",
                "Data replication and failover strategies",
            ],
        },

    ],
};


// cloudMigrationSuccessData.js
export const cloudMigrationSuccessData = {
    id: "cloud-migration-success",
    label: "Ensuring Success",
    title: "Ensuring Cloud Migration Success",
    description:
        "Our step-by-step cloud migration process ensures a smooth transition, mitigating risk and maximizing ROI.",
    processes: [
        {
            icon: "clipboard-list",
            title: "Discovery & Planning",
            description:
                "Identify business needs, workloads, and performance goals to shape migration strategy.",
            features: [
                "Inventory and workload analysis",
                "Platform selection (AWS, Azure, GCP)",
                "Risk and compliance evaluation",
            ],
        },
        {
            icon: "cloud-upload",
            title: "Migration Execution",
            description:
                "Migrate systems securely with minimal downtime and performance optimization.",
            features: [
                "Data and application transfer",
                "Real-time monitoring and rollback plans",
                "Incremental and full migration options",
            ],
        },
        {
            icon: "settings",
            title: "Post-Migration Optimization",
            description:
                "Ensure long-term success with performance tuning and continuous monitoring.",
            features: [
                "Usage and cost reporting",
                "Automated scaling and updates",
                "Compliance and security validation",
            ],
        },
    ],
};


// cloudMigrationTechStackData.js
export const cloudMigrationTechStackData = {
    id: "cloud-migration-tech-stack",
    label: "Our Tech Stack",
    title: "Cloud Migration Tools & Platforms We Use",
    description:
        "We utilize best-in-class cloud tools, platforms, and frameworks to deliver secure and efficient migrations.",
    categories: [
        {
            title: "DevOps & CI/CD",
            technologies: [
                { name: "Jenkins", icon: "Settings" },
                { name: "GitHub Actions", icon: "Settings" },
                { name: "Terraform", icon: "Settings" },
            ],
        },
        {
            title: "Security & Compliance",
            technologies: [
                { name: "AWS Identity and Access Management (IAM)", icon: "Shield" },
                { name: "HashiCorp Vault", icon: "Shield" },
                { name: "Azure Security Center", icon: "Shield" },
            ],
        },
        {
            title: "Data Migration Tools",
            technologies: [
                { name: "AWS Database Migration Service", icon: "Database" },
                { name: "Azure Database Migration Service", icon: "Database" },
                { name: "Google Cloud Data Transfer", icon: "Database" },
            ],
        },
        {
            title: "Automation & Orchestration",
            technologies: [
                { name: "Ansible", icon: "Zap" },
                { name: "Chef", icon: "Zap" },
                { name: "Puppet", icon: "Zap" },
            ],
        },

    ],
};
