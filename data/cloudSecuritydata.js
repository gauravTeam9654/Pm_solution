export const cloudSecurityServicesData = {
    id: "cloud-security-services",
    label: "Cloud Security Services",
    title: "End-to-End Cloud Security Services",
    description: (
        <>
            We safeguard your cloud infrastructure with robust security strategies, continuous monitoring,
            and compliance enforcement to protect your data and operations.
        </>
    ),
    services: [
        {
            title: "Security Architecture & Design",
            description: "Design secure cloud architectures with zero trust principles and layered defense.",
            features: [
                "Identity-centric security design",
                "Network segmentation and firewalls",
                "Zero Trust and Least Privilege enforcement",
            ],
        },
        {
            title: "Threat Detection & Response",
            description: "Monitor, detect, and respond to threats in real-time across cloud environments.",
            features: [
                "24/7 Security Operations Center (SOC)",
                "SIEM and threat intelligence integration",
                "Incident response and remediation workflows",
            ],
        },
        {
            title: "Cloud Compliance & Governance",
            description: "Ensure your cloud aligns with industry standards and regulatory frameworks.",
            features: [
                "Compliance audits (HIPAA, GDPR, SOC 2)",
                "Policy enforcement and access controls",
                "Cloud Security Posture Management (CSPM)",
            ],
        },
        {
            title: "Data Protection & Encryption",
            description: "Protect sensitive data in transit and at rest using advanced encryption techniques.",
            features: [
                "End-to-end data encryption",
                "Key Management Systems (KMS)",
                "Secure backups and disaster recovery",
            ],
        },
    ],
};


export const cloudSecuritySuccessData = {
    id: "cloud-security-success",
    label: "Ensuring Success",
    title: "Ensuring Cloud Security Resilience",
    description:
        "Our proven approach strengthens your cloud security posture and minimizes risks through continuous improvement.",
    processes: [
        {
            icon: "shield",
            title: "Assessment & Strategy",
            description:
                "Evaluate current cloud security posture and define a risk-based strategy.",
            features: [
                "Security gap analysis",
                "Threat modeling and risk profiling",
                "Security roadmap development",
            ],
        },
        {
            icon: "alert-triangle",
            title: "Implementation & Hardening",
            description:
                "Deploy and configure cloud-native and third-party tools for secure operations.",
            features: [
                "Firewall and network security",
                "IAM and MFA configuration",
                "Data encryption and DLP",
            ],
        },
        {
            icon: "repeat",
            title: "Continuous Monitoring & Compliance",
            description:
                "Ensure ongoing protection and regulatory compliance through automation and review.",
            features: [
                "Automated threat detection",
                "Real-time logging and alerting",
                "Regular audits and compliance checks",
            ],
        },
    ],
};


export const cloudSecurityTechStackData = {
    id: "cloud-security-tech-stack",
    label: "Our Tech Stack",
    title: "Cloud Security Tools & Platforms We Use",
    description:
        "We use industry-leading tools and frameworks to protect cloud workloads, data, and users.",
    categories: [
        {
            title: "Identity & Access Management",
            technologies: [
                { name: "AWS IAM", icon: "Lock" },
                { name: "Azure Active Directory", icon: "Lock" },
                { name: "Okta", icon: "Lock" },
            ],
        },
        {
            title: "Threat Detection & Monitoring",
            technologies: [
                { name: "AWS GuardDuty", icon: "Eye" },
                { name: "Microsoft Defender for Cloud", icon: "Eye" },
                { name: "CrowdStrike Falcon", icon: "Eye" },
            ],
        },
        {
            title: "Compliance & Posture Management",
            technologies: [
                { name: "Prisma Cloud", icon: "Shield" },
                { name: "AWS Security Hub", icon: "Shield" },
                { name: "Azure Policy", icon: "Shield" },
            ],
        },
        {
            title: "Encryption & Data Protection",
            technologies: [
                { name: "HashiCorp Vault", icon: "Key" },
                { name: "AWS KMS", icon: "Key" },
                { name: "Azure Key Vault", icon: "Key" },
            ],
        },
    ],
};
