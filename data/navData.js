// export const navItems = [
//     {
//         title: "Services",
//         path: null,
//         submenu: [
//             {
//                 title: "Software Development Services",
//                 description: "Comprehensive software solutions",
//                 icon: "software-icon",
//                 sideitems: [
//                     { title: "Software Development", path: "/software-development", active: true },
//                     { title: "Application Development", path: "/application-development" },
//                     { title: "Dedicated Software Teams", path: "/dedicated-teams" },
//                     { title: "eCommerce", path: "/ecommerce" },
//                     { title: "QA & Testing", path: "/qa-testing" },
//                     { title: "Cloud Services", path: "/cloud-services" },
//                     { title: "Data Solutions", path: "/data-solutions" },
//                     { title: "AI & ML Solutions", path: "/ai-ml-solutions" }
//                 ],
//                 tilesBySideitem: {
//                     "Software Development": {
//                         heading: "Software Development",
//                         subheading: "Comprehensive software solutions",
//                         items: [
//                             { icon: "consulting-icon", path: "/consulting" },
//                             { icon: "development-icon", path: "/development" },
//                             { icon: "support-icon", path: "/support" }
//                         ]
//                     },
//                     "Application Development": {
//                         heading: "Application Development",
//                         subheading: "End-to-end app development",
//                         items: [
//                             { icon: "consulting-icon", path: "/app-consulting" },
//                             { icon: "development-icon", path: "/application-development" }
//                         ]
//                     },
//                     "Dedicated Software Teams": {
//                         heading: "Dedicated Software Teams",
//                         subheading: "Tailored team solutions",
//                         items: [
//                             { icon: "team-icon", path: "/team-augmentation" },
//                             { icon: "dedicated-icon", path: "/dedicated-teams" }
//                         ]
//                     },
//                     "eCommerce": {
//                         heading: "eCommerce",
//                         subheading: "Robust online commerce solutions",
//                         items: [
//                             { icon: "ecommerce-icon", path: "/ecommerce-solutions" },
//                             { icon: "consulting-icon", path: "/ecommerce-consulting" }
//                         ]
//                     },
//                     "QA & Testing": {
//                         heading: "QA & Testing",
//                         subheading: "Ensure quality and reliability",
//                         items: [
//                             { icon: "qa-icon", path: "/qa-testing" },
//                             { icon: "testing-icon", path: "/automated-testing" }
//                         ]
//                     },
//                     "Cloud Services": {
//                         heading: "Cloud Services",
//                         subheading: "Scalable cloud solutions",
//                         items: [
//                             { icon: "cloud-icon", path: "/cloud-services" },
//                             { icon: "migration-icon", path: "/cloud-migration" }
//                         ]
//                     },
//                     "Data Solutions": {
//                         heading: "Data Solutions",
//                         subheading: "Insightful data management",
//                         items: [
//                             { icon: "data-icon", path: "/data-solutions" },
//                             { icon: "analytics-icon", path: "/data-analytics" }
//                         ]
//                     },
//                     "AI & ML Solutions": {
//                         heading: "AI & ML Solutions",
//                         subheading: "Intelligent AI and ML services",
//                         items: [
//                             { icon: "ai-icon", path: "/ai-ml-solutions" },
//                             { icon: "ml-icon", path: "/machine-learning" }
//                         ]
//                     }
//                 },
//                 columnsBySideitem: {
//                     "Software Development": [
//                         {
//                             title: "Consulting",
//                             items: [
//                                 { title: "Software Consulting", description: "Expert advice on tech", path: "/software-consulting" },
//                                 { title: "IT Consulting", description: "Expert IT solutions, delivered", path: "/it-consulting" },
//                                 { title: "Agile Consulting", description: "Agile expertise, faster results", path: "/agile-consulting" },
//                                 { title: "CRM Consulting", description: "Optimizing customer relations", path: "/crm-consulting" },
//                                 { title: "View More", path: "/consulting", isViewMore: true }
//                             ]
//                         },
//                         {
//                             title: "Development",
//                             items: [
//                                 { title: "Custom Software", description: "Tailored solutions for excellence", path: "/custom-software" },
//                                 { title: "Enterprise Software", description: "Powering enterprise growth", path: "/enterprise-software" },
//                                 { title: "Software Product Engineering", description: "Building market-ready software", path: "/software-product-engineering" },
//                                 { title: "Application Development", description: "Transform ideas into powerful apps", path: "/application-development" },
//                                 { title: "View More", path: "/development", isViewMore: true }
//                             ]
//                         },
//                         {
//                             title: "Maintenance & Support",
//                             items: [
//                                 { title: "Application Maintenance", description: "Effortless app maintenance", path: "/application-maintenance" },
//                                 { title: "Application Modernization", description: "Update your applications", path: "/application-modernization" }
//                             ]
//                         },
//                         {
//                             title: "Delivery Models",
//                             items: [
//                                 { title: "IT Staff Augmentation", description: "On-demand top resources", path: "/it-staff-augmentation" },
//                                 { title: "Dedicated Development Team", description: "Your expert dev team", path: "/dedicated-development-team" },
//                                 { title: "Software Development Outsourcing", description: "Outsource, excel, succeed", path: "/software-development-outsourcing" },
//                                 { title: "Nearshore Software Development", description: "Nearshore excellence, always", path: "/nearshore-software-development" },
//                                 { title: "View More", path: "/delivery-models", isViewMore: true }
//                             ]
//                         }
//                     ],
//                     "Application Development": [
//                         {
//                             title: "DEVELOPMENT",
//                             items: [
//                                 { title: "Web App Development", description: "Innovative browser applications", path: "/web-app-development-services" },
//                                 { title: "Mobile App Development", description: "Seamless mobile experiences", path: "/mobile-app-development-services" },
//                                 { title: "Blockcahin Development", description: "Custom blockchain solutions ", path: "/blockcahin-development-services" },
//                                 { title: "Software Development", description: "Building market-ready software", path: "/software-development-services" },
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Application Maintenance", description: "Effortless app maintenance", path: "/application-maintenance" },
//                                 { title: "Application Modernization", description: "Update your applications", path: "/application-modernization" }
//                             ]
//                         }
//                     ],
//                     "Dedicated Software Teams": [
//                         {
//                             title: "DELIVERY MODELS",
//                             items: [
//                                 { title: "Dedicated Development Team", description: "Your expert dev team", path: "/dedicated-development-team" },
//                                 { title: "IT Staff Augmentation", description: "On-demand top resources", path: "/it-staff-augmentation" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Team Support", description: "Support for your team", path: "/team-support" },
//                                 { title: "Resource Management", description: "Optimize resources", path: "/resource-management" }
//                             ]
//                         }
//                     ],
//                     "eCommerce": [
//                         {
//                             title: "ECOMMERCE SOLUTIONS",
//                             items: [
//                                 { title: "eCommerce Development", description: "Build robust online stores", path: "/ecommerce-development" },
//                                 { title: "eCommerce Consulting", description: "Expert guidance for growth", path: "/ecommerce-consulting" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "eCommerce Maintenance", description: "Keep your store running", path: "/ecommerce-maintenance" },
//                                 { title: "Store Optimization", description: "Optimize for conversions", path: "/store-optimization" }
//                             ]
//                         }
//                     ],
//                     "QA & Testing": [
//                         {
//                             title: "QUALITY ASSURANCE",
//                             items: [
//                                 { title: "QA & Testing Services", description: "Ensure flawless software", path: "/qa-testing-services" },
//                                 { title: "Automated Testing", description: "Streamline testing processes", path: "/automated-testing" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Testing Support", description: "Ongoing testing support", path: "/testing-support" },
//                                 { title: "Bug Fixing", description: "Resolve issues quickly", path: "/bug-fixing" }
//                             ]
//                         }
//                     ],
//                     "Cloud Services": [
//                         {
//                             title: "CLOUD SOLUTIONS",
//                             items: [
//                                 { title: "Cloud Migration", description: "Seamless cloud transitions", path: "/cloud-migration" },
//                                 { title: "Cloud Management", description: "Optimize cloud operations", path: "/cloud-management" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Cloud Support", description: "Reliable cloud support", path: "/cloud-support" },
//                                 { title: "Cloud Optimization", description: "Maximize cloud efficiency", path: "/cloud-optimization" }
//                             ]
//                         }
//                     ],
//                     "Data Solutions": [
//                         {
//                             title: "DATA MANAGEMENT",
//                             items: [
//                                 { title: "Data Analytics", description: "Unlock insights from data", path: "/data-analytics" },
//                                 { title: "Data Integration", description: "Seamless data connectivity", path: "/data-integration" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Data Support", description: "Ongoing data support", path: "/data-support" },
//                                 { title: "Data Security", description: "Protect your data", path: "/data-security" }
//                             ]
//                         }
//                     ],
//                     "AI & ML Solutions": [
//                         {
//                             title: "AI & ML",
//                             items: [
//                                 { title: "AI Development", description: "Innovative AI solutions", path: "/ai-development" },
//                                 { title: "Machine Learning", description: "Smart ML models", path: "/machine-learning" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "AI Support", description: "Support for AI solutions", path: "/ai-support" },
//                                 { title: "ML Optimization", description: "Optimize ML models", path: "/ml-optimization" }
//                             ]
//                         }
//                     ]
//                 },
//             }
//         ]
//     },
//     {
//         title: "Who We Serve",
//         path: null,
//         submenu: [
//             {
//                 title: "Startups and Product Companies",
//                 description: "Support for innovative businesses",
//                 icon: "startup-icon",
//                 sideitems: [
//                     { title: "Startups and Product Companies", path: "/startups-product-companies", active: true },
//                     { title: "Startup Support", path: "/startup-support" },
//                     { title: "Product Development", path: "/product-development" }
//                 ],
//                 tilesBySideitem: {
//                     "Startups and Product Companies": {
//                         heading: "Startups and Product Companies",
//                         subheading: "Support for growth and innovation",
//                         items: [
//                             { icon: "growth-icon", path: "/startup-growth" },
//                             { icon: "innovation-icon", path: "/product-innovation" }
//                         ]
//                     },
//                     "Startup Support": {
//                         heading: "Startup Support",
//                         subheading: "Comprehensive startup solutions",
//                         items: [
//                             { icon: "support-icon", path: "/startup-support" },
//                             { icon: "consulting-icon", path: "/growth-consulting" }
//                         ]
//                     },
//                     "Product Development": {
//                         heading: "Product Development",
//                         subheading: "Build innovative products",
//                         items: [
//                             { icon: "development-icon", path: "/product-development" },
//                             { icon: "design-icon", path: "/ui-ux-design" }
//                         ]
//                     }
//                 },
//                 columnsBySideitem: {
//                     "Startups and Product Companies": [
//                         {
//                             title: "STARTUP SUPPORT",
//                             items: [
//                                 { title: "MVP Development", description: "Launch your idea quickly", path: "/mvp-development" },
//                                 { title: "Product Consulting", description: "Expert guidance for growth", path: "/product-consulting" }
//                             ]
//                         },
//                         {
//                             title: "PRODUCT GROWTH",
//                             items: [
//                                 { title: "SaaS Development", description: "Build scalable SaaS products", path: "/saas-development" },
//                                 { title: "CTO as a Service", description: "Strategic tech leadership", path: "/cto-as-service" }
//                             ]
//                         }
//                     ],
//                     "Startup Support": [
//                         {
//                             title: "SUPPORT SERVICES",
//                             items: [
//                                 { title: "Idea Validation", description: "Validate your startup idea", path: "/idea-validation" },
//                                 { title: "Market Research", description: "Understand your market", path: "/market-research" }
//                             ]
//                         },
//                         {
//                             title: "CONSULTING",
//                             items: [
//                                 { title: "Growth Consulting", description: "Strategies to grow", path: "/growth-consulting" },
//                                 { title: "Tech Consulting", description: "Tech expertise", path: "/tech-consulting" }
//                             ]
//                         }
//                     ],
//                     "Product Development": [
//                         {
//                             title: "DEVELOPMENT SERVICES",
//                             items: [
//                                 { title: "UI/UX Design", description: "Create engaging designs", path: "/ui-ux-design" },
//                                 { title: "Prototyping", description: "Build functional prototypes", path: "/prototyping" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Product Support", description: "Ongoing support", path: "/product-support" },
//                                 { title: "Maintenance", description: "Keep it running", path: "/maintenance" }
//                             ]
//                         }
//                     ]
//                 },
//                 clientTypes: [
//                     { title: "For Startups", description: "Custom software for business goals", icon: "startup-icon", path: "/startups" },
//                     { title: "For Enterprises", description: "End-to-end automation solutions", icon: "enterprise-icon", path: "/enterprises" },
//                     { title: "For Agencies", description: "Expand with white-label services", icon: "agency-icon", path: "/agencies" }
//                 ]
//             },
//             {
//                 title: "Industries",
//                 description: "Solutions for diverse sectors",
//                 icon: "industry-icon",
//                 sideitems: [
//                     { title: "Industries", path: "/industries", active: true },
//                     { title: "Healthcare", path: "/healthcare" },
//                     { title: "Finance", path: "/finance" }
//                 ],
//                 tilesBySideitem: {
//                     "Industries": {
//                         heading: "Industries",
//                         subheading: "Tailored industry solutions",
//                         items: [
//                             { icon: "sector-icon", path: "/sector-solutions" },
//                             { icon: "support-icon", path: "/industry-support" }
//                         ]
//                     },
//                     "Healthcare": {
//                         heading: "Healthcare",
//                         subheading: "Innovative healthcare solutions",
//                         items: [
//                             { icon: "healthcare-icon", path: "/healthcare-services" },
//                             { icon: "patient-icon", path: "/patient-care" }
//                         ]
//                     },
//                     "Finance": {
//                         heading: "Finance",
//                         subheading: "Secure financial solutions",
//                         items: [
//                             { icon: "finance-icon", path: "/finance-services" },
//                             { icon: "security-icon", path: "/fraud-prevention" }
//                         ]
//                     }
//                 },
//                 columnsBySideitem: {
//                     "Industries": [
//                         {
//                             title: "SECTOR SOLUTIONS",
//                             items: [
//                                 { title: "Healthcare Solutions", description: "Innovate in healthcare", path: "/healthcare-solutions" },
//                                 { title: "Finance Solutions", description: "Secure financial systems", path: "/finance-solutions" }
//                             ]
//                         },
//                         {
//                             title: "INDUSTRY SUPPORT",
//                             items: [
//                                 { title: "Retail Solutions", description: "Enhance retail operations", path: "/retail-solutions" },
//                                 { title: "Education Solutions", description: "Modernize education", path: "/education-solutions" }
//                             ]
//                         }
//                     ],
//                     "Healthcare": [
//                         {
//                             title: "HEALTHCARE SERVICES",
//                             items: [
//                                 { title: "Telemedicine", description: "Remote healthcare solutions", path: "/telemedicine" },
//                                 { title: "Patient Management", description: "Streamline patient care", path: "/patient-management" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Healthcare Support", description: "Ongoing support", path: "/healthcare-support" },
//                                 { title: "Compliance", description: "Meet regulations", path: "/compliance" }
//                             ]
//                         }
//                     ],
//                     "Finance": [
//                         {
//                             title: "FINANCE SERVICES",
//                             items: [
//                                 { title: "Payment Systems", description: "Secure payment solutions", path: "/payment-systems" },
//                                 { title: "Fraud Detection", description: "Advanced fraud prevention", path: "/fraud-detection" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Finance Support", description: "Support for finance", path: "/finance-support" },
//                                 { title: "Security Audits", description: "Ensure security", path: "/security-audits" }
//                             ]
//                         }
//                     ]
//                 },
//                 clientTypes: [
//                     { title: "For Startups", description: "Custom software for business goals", icon: "startup-icon", path: "/startups" },
//                     { title: "For Enterprises", description: "End-to-end automation solutions", icon: "enterprise-icon", path: "/enterprises" },
//                     { title: "For Agencies", description: "Expand with white-label services", icon: "agency-icon", path: "/agencies" }
//                 ]
//             }
//         ]
//     },
//     {
//         title: "Technologies",
//         path: null,
//         submenu: [
//             {
//                 title: "Trending and Platforms",
//                 description: "Latest tech platforms",
//                 icon: "trending-icon",
//                 sideitems: [
//                     { title: "Trending and Platforms", path: "/trending-platforms", active: true },
//                     { title: "Cloud Platforms", path: "/cloud-platforms" },
//                     { title: "Emerging Tech", path: "/emerging-tech" }
//                 ],
//                 tilesBySideitem: {
//                     "Trending and Platforms": {
//                         heading: "Trending and Platforms",
//                         subheading: "Explore latest technologies",
//                         items: [
//                             { icon: "cloud-icon", path: "/cloud-platforms" },
//                             { icon: "emerging-icon", path: "/emerging-tech" }
//                         ]
//                     },
//                     "Cloud Platforms": {
//                         heading: "Cloud Platforms",
//                         subheading: "Scalable cloud solutions",
//                         items: [
//                             { icon: "cloud-icon", path: "/cloud-services" },
//                             { icon: "management-icon", path: "/cloud-management" }
//                         ]
//                     },
//                     "Emerging Tech": {
//                         heading: "Emerging Tech",
//                         subheading: "Innovative technologies",
//                         items: [
//                             { icon: "tech-icon", path: "/new-technologies" },
//                             { icon: "ai-icon", path: "/ai-innovations" }
//                         ]
//                     }
//                 },
//                 columnsBySideitem: {
//                     "Trending and Platforms": [
//                         {
//                             title: "PLATFORMS",
//                             items: [
//                                 { title: "AWS", description: "Scalable cloud solutions", path: "/aws" },
//                                 { title: "Azure", description: "Enterprise cloud platform", path: "/azure" }
//                             ]
//                         },
//                         {
//                             title: "TRENDS",
//                             items: [
//                                 { title: "Blockchain", description: "Secure decentralized tech", path: "/blockchain" },
//                                 { title: "IoT", description: "Connected device solutions", path: "/iot" }
//                             ]
//                         }
//                     ],
//                     "Cloud Platforms": [
//                         {
//                             title: "CLOUD SERVICES",
//                             items: [
//                                 { title: "Google Cloud", description: "AI-driven cloud solutions", path: "/google-cloud" },
//                                 { title: "IBM Cloud", description: "Hybrid cloud platform", path: "/ibm-cloud" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Cloud Support", description: "Ongoing support", path: "/cloud-support" },
//                                 { title: "Cloud Optimization", description: "Maximize efficiency", path: "/cloud-optimization" }
//                             ]
//                         }
//                     ],
//                     "Emerging Tech": [
//                         {
//                             title: "NEW TECHNOLOGIES",
//                             items: [
//                                 { title: "AI Innovations", description: "Cutting-edge AI tech", path: "/ai-innovations" },
//                                 { title: "AR/VR", description: "Immersive experiences", path: "/ar-vr" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Tech Support", description: "Support for new tech", path: "/tech-support" },
//                                 { title: "Innovation Consulting", description: "Consulting for innovation", path: "/innovation-consulting" }
//                             ]
//                         }
//                     ]
//                 },
//                 clientTypes: [
//                     { title: "For Startups", description: "Custom software for growing businesses", icon: "startup-icon", path: "/startups" },
//                     { title: "For Enterprises", description: "End-to-end solutions for maximum impact", icon: "enterprise-icon", path: "/enterprises" },
//                     { title: "For Agencies", description: "Expand with white-label services", icon: "agency-icon", path: "/agencies" }
//                 ]
//             },
//             {
//                 title: "Programming",
//                 description: "Mastery in key languages",
//                 icon: "programming-icon",
//                 sideitems: [
//                     { title: "Programming", path: "/programming", active: true },
//                     { title: "Frontend", path: "/frontend" },
//                     { title: "Backend", path: "/backend" }
//                 ],
//                 tilesBySideitem: {
//                     "Programming": {
//                         heading: "Programming",
//                         subheading: "Expertise in languages and frameworks",
//                         items: [
//                             { icon: "language-icon", path: "/languages" },
//                             { icon: "framework-icon", path: "/frameworks" }
//                         ]
//                     },
//                     "Frontend": {
//                         heading: "Frontend",
//                         subheading: "Modern frontend development",
//                         items: [
//                             { icon: "frontend-icon", path: "/frontend-tech" },
//                             { icon: "ui-icon", path: "/ui-development" }
//                         ]
//                     },
//                     "Backend": {
//                         heading: "Backend",
//                         subheading: "Robust backend solutions",
//                         items: [
//                             { icon: "backend-icon", path: "/backend-tech" },
//                             { icon: "server-icon", path: "/server-solutions" }
//                         ]
//                     }
//                 },
//                 columnsBySideitem: {
//                     "Programming": [
//                         {
//                             title: "LANGUAGES",
//                             items: [
//                                 { title: "Python", description: "Versatile programming language", path: "/python" },
//                                 { title: "Java", description: "Robust and scalable", path: "/java" }
//                             ]
//                         },
//                         {
//                             title: "FRAMEWORKS",
//                             items: [
//                                 { title: "React", description: "Dynamic UI development", path: "/react" },
//                                 { title: "Node.js", description: "Server-side JavaScript", path: "/node" }
//                             ]
//                         }
//                     ],
//                     "Frontend": [
//                         {
//                             title: "FRONTEND TECH",
//                             items: [
//                                 { title: "Angular", description: "Powerful web framework", path: "/angular" },
//                                 { title: "Vue.js", description: "Progressive JavaScript framework", path: "/vue" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Frontend Support", description: "Ongoing support", path: "/frontend-support" },
//                                 { title: "UI Optimization", description: "Optimize interfaces", path: "/ui-optimization" }
//                             ]
//                         }
//                     ],
//                     "Backend": [
//                         {
//                             title: "BACKEND TECH",
//                             items: [
//                                 { title: "Laravel", description: "PHP framework for web apps", path: "/laravel" },
//                                 { title: "Django", description: "Python web framework", path: "/django" }
//                             ]
//                         },
//                         {
//                             title: "SUPPORT",
//                             items: [
//                                 { title: "Backend Support", description: "Support for backend", path: "/backend-support" },
//                                 { title: "Server Management", description: "Manage servers", path: "/server-management" }
//                             ]
//                         }
//                     ]
//                 },
//                 clientTypes: [
//                     { title: "For Startups", description: "Custom software for growing businesses", icon: "startup-icon", path: "/startups" },
//                     { title: "For Enterprises", description: "End-to-end solutions for maximum impact", icon: "enterprise-icon", path: "/enterprises" },
//                     { title: "For Agencies", description: "Expand with white-label services", icon: "agency-icon", path: "/agencies" }
//                 ]
//             }
//         ]
//     },
//     {
//         title: "Solutions",
//         path: null,
//         submenu: [
//             {
//                 title: "Solutions",
//                 description: "Growth-driven solutions for diverse industries",
//                 icon: "solutions-icon",
//                 tiles: {
//                     heading: "Solutions",
//                     subheading: "Tailored business solutions",
//                     items: [
//                         { icon: "business-icon", path: "/business-solutions" },
//                         { icon: "automation-icon", path: "/automation-solutions" }
//                     ]
//                 },
//                 columns: [
//                     {
//                         title: "BUSINESS SOLUTIONS",
//                         items: [
//                             { title: "Financial Management", description: "Streamline financial operations", path: "/financial-management" },
//                             { title: "Workforce Management", description: "Optimize workforce efficiency", path: "/workforce-management" }
//                         ]
//                     },
//                     {
//                         title: "AUTOMATION SOLUTIONS",
//                         items: [
//                             { title: "Robotic Process Automation", description: "Automate repetitive tasks", path: "/rpa" },
//                             { title: "CRM Systems", description: "Enhance customer relations", path: "/crm-systems" }
//                         ]
//                     }
//                 ],
//                 clientTypes: [
//                     { title: "For Startups", description: "Custom solutions for growing businesses", icon: "startup-icon", path: "/startups" },
//                     { title: "For Enterprises", description: "End-to-end solutions for maximum impact", icon: "enterprise-icon", path: "/enterprises" },
//                     { title: "For Agencies", description: "Expand with white-label services", icon: "agency-icon", path: "/agencies" }
//                 ]
//             }
//         ]
//     },
//     {
//         title: "Case Studies",
//         path: "/case-studies",
//         submenu: null
//     },
//     {
//         title: "CONTACT US",
//         path: "/contact",
//         submenu: null,
//         isButton: true
//     }
// ];




export const navItems = [
    {
        title: "Services",
        path: null,
        submenu: [
            {
                title: "Software Dev",
                path: "/software-development",
                subitems: [
                    { title: "Custom Software", path: "/software-development-services" },
                    { title: "Enterprise Software", path: "/enterprise-software-services" },
                    { title: "Software Consulting", path: "/software-consulting-services" },
                    { title: "Agile Dev", path: "/agile-development-services" }
                ]
            },
            {
                title: "App Dev",
                path: "/application-development",
                subitems: [
                    { title: "Web Apps", path: "/web-app-development-services" },
                    { title: "Mobile Apps", path: "/mobile-app-development-services" },
                    { title: "Native Apps", path: "/native-app-development-services" },
                    { title: "iOS Apps", path: "/ios-app-development-services" },
                    { title: "Android Apps", path: "/android-app-development-services" },
                    { title: "React Native", path: "/react-native-app-development-services" },
                    { title: "Flutter Apps", path: "/flutter-app-development-services" },
                    { title: "Wearable Apps", path: "/wearable-app-development" },
                    { title: "Top App Dev India", path: "/top-app-development-company-in-india" },
                    { title: "App Maintenance", path: "/app-maintenance-services" },
                    { title: "UI/UX Design", path: "/ui-ux-design-services" }
                ]
            },
            {
                title: "Blockchain",
                path: "/blockchain",
                subitems: [
                    { title: "Blockchain Dev", path: "/blockchain-development-services" },
                    { title: "DeFi Dev", path: "/defi-development-services" },
                    { title: "DEX Dev", path: "/decentralized-exchange-development-services" },
                    { title: "Custom Blockchain", path: "/custom-blockchain-development-services" },
                    { title: "Smart Contracts", path: "/smart-contracts-development-services" },
                    { title: "Blockchain Consulting", path: "/blockchain-consulting-services" },

                    // { title: "Custom Blockchain", path: "/custom-blockchain-development-services" },
                    // { title: "DEX Dev", path: "/decentralized-exchange-development-services" }
                ]
            },
            {
                title: "Crypto",
                path: "/crypto",
                subitems: [
                    { title: "Crypto Payment", path: "/crypto-payment-gateway-development-services" },
                    { title: "Crypto Wallet", path: "/cryptocurrency-wallet-development-services" },
                    { title: "Crypto Dev", path: "/cryptocurrency-development-services" },
                    { title: "Crypto Exchange", path: "/cryptocurrency-exchange-development-services" },
                ]
            },
            {
                title: "eCommerce",
                path: "/ecommerce",
                subitems: [
                    { title: "Store Dev", path: "/store-development-services" },
                    { title: "eCommerce Consulting", path: "/ecommerce-consulting-services" },
                    { title: "Payment Integration", path: "/payment-integration-services" },
                    { title: "Store Optimization", path: "/store-optimization-services" }
                ]
            },
            {
                title: "QA & Testing",
                path: "/qa-testing",
                subitems: [
                    { title: "Automated Testing", path: "/automated-testing-services" },
                    { title: "Quality Assurance", path: "/quality-assurance-services" },
                    { title: "Performance Testing", path: "/performance-testing-services" },
                    { title: "Security Testing", path: "/security-testing-services" }
                ]
            },
            {
                title: "Cloud Services",
                path: "/cloud-services",
                subitems: [
                    { title: "Cloud Migration", path: "/cloud-migration-services" },
                    { title: "Cloud Management", path: "/cloud-management-services" },
                    { title: "Cloud Security", path: "/cloud-security-services" },
                    { title: "Cloud Consulting", path: "/cloud-consulting-services" }
                ]
            },
            {
                title: "Data Solutions",
                path: "/data-solutions",
                subitems: [
                    { title: "Data Analytics", path: "/data-analytics-services" },
                    { title: "Data Integration", path: "/data-integration-services" },
                    { title: "Big Data", path: "/big-data-solutions-services" },
                    { title: "Data Visualization", path: "/data-visualization-services" }
                ]
            },
            {
                title: "AI & ML",
                path: "/ai-ml",
                subitems: [
                    { title: "AI Apps", path: "/artificial-intelligence-app-development" },
                    { title: "AI Technology", path: "/artificial-intelligence-technology" },
                    { title: "Chatbot Dev", path: "/chatbot-development-services" },
                    { title: "AI Consulting", path: "/ai-consulting-services" }
                ]
            },
            {
                title: "AR/VR",
                path: "/ar-vr",
                subitems: [
                    { title: "AR Apps", path: "/augmented-reality-app-development" },
                    { title: "VR Solutions", path: "/virtual-reality-app-development" },
                    { title: "Metaverse Dev", path: "/metaverse-development-services" },
                    { title: "AR/VR Consulting", path: "/ar-vr-consulting-services" }
                ]
            },
            {
                title: "IoT",
                path: "/iot",
                subitems: [
                    { title: "IoT Solutions", path: "/internet-of-things" },
                    { title: "IoT Apps", path: "/iot-app-development" }
                ]
            },
            {
                title: "DevOps",
                path: "/devops",
                subitems: [
                    { title: "DevOps Services", path: "/devops-services" }
                ]
            }
        ]
    },
    {
        title: "Who We Serve",
        path: null,
        submenu: [
            {
                title: "Startups",
                path: "/startups",
                subitems: [
                    { title: "MVP Dev", path: "/mvp-development-services" },
                    // { title: "Product Consulting", path: "/product-consulting-services" },
                    { title: "Growth Strategies", path: "/startup-focused-services" },
                    { title: "Funding Support", path: "/funding-support-services" }
                ]
            },
            {
                title: "Enterprises",
                path: "/enterprises",
                subitems: [
                    { title: "Enterprise Solutions", path: "/enterprises-focused-services" },
                    { title: "IT Consulting", path: "/it-consulting-services" },
                    { title: "Digital Transformation", path: "/digital-transformation-services" },
                    { title: "Legacy Modernization", path: "/legacy-modernization-services" }
                ]
            },
            {
                title: "Industries",
                path: "/industries",
                subitems: [
                    { title: "Healthcare", path: "/healthcare-services" },
                    { title: "Finance", path: "/finance-services" },
                    { title: "Retail", path: "/retail-services" },
                    { title: "Education", path: "/education-services" }
                ]
            },

            {
                title: "Agency",
                path: "/agency",
                subitems: [
                    { title: "Agency Solutions", path: "/agency-focused-services" },

                ]
            }


        ]
    },
    {
        title: "Technologies",
        path: null,
        submenu: [
            {
                title: "Platforms",
                path: "/platforms",
                subitems: [
                    { title: "AWS", path: "/aws-services" },
                    { title: "Azure", path: "/azure-services" },
                    { title: "Google Cloud", path: "/google-cloud-services" },
                    { title: "IBM Cloud", path: "/ibm-cloud-services" }
                ]
            },
            {
                title: "Technologies",
                path: "/technologies",
                subitems: [
                    { title: "React", path: "/react-js-development-services" },
                    { title: "Node.js", path: "/node-js-development-services" },
                    { title: "Angular JS", path: "/angular-js-development-services" },
                    { title: "Ruby on Rails", path: "/ruby-on-rails-development-services" },
                    { title: "MEAN Stack", path: "/meanstack-development-services" },
                    { title: "MERN Stack", path: "/mern-stack-development-services" },
                    { title: "Python", path: "/python-development-services" },
                    { title: "Java", path: "/java-development-services" },
                ]
            },
            {
                title: "Blockchain",
                path: "/blockchain-tech",
                subitems: [
                    { title: "Smart Contracts", path: "/smart-contracts" },
                    { title: "DApps", path: "/dapps" },
                    { title: "Web3 Dev", path: "/web3-development" },
                    { title: "Crypto Solutions", path: "/crypto-solutions" }
                ]
            },
            {
                title: "Game Dev",
                path: "/game-development",
                subitems: [
                    { title: "Unity Dev", path: "/unity-development" },
                    { title: "Unreal Engine", path: "/unreal-engine" },
                    { title: "Mobile Games", path: "/mobile-game-app-development" },
                    { title: "Game Design", path: "/game-design" }
                ]
            },
            {
                title: "AR/VR",
                path: "/ar-vr-tech",
                subitems: [
                    { title: "Augmented Reality", path: "/augmented-reality" },
                    { title: "Virtual Reality", path: "/virtual-reality" },
                    { title: "Mixed Reality", path: "/mixed-reality-tech" },
                    { title: "Immersive Experiences", path: "/immersive-experiences" }
                ]
            }
        ]
    },
    {
        title: "Solutions",
        path: "/solutions",
        submenu: [
            {
                title: "Business Solutions",
                path: "/business-solutions",
                subitems: [
                    { title: "Financial Management", path: "/financial-management-services" },
                    { title: "Workforce Management", path: "/workforce-management-services" },
                    { title: "Supply Chain", path: "/supply-chain-services" },
                    { title: "Customer Analytics", path: "/customer-analytics-services" }
                ]
            },
            {
                title: "Automation",
                path: "/automation",
                subitems: [
                    { title: "RPA", path: "/rpa-services" },
                    { title: "CRM Systems", path: "/crm-systems-services" },
                    { title: "Workflow Automation", path: "/workflow-automation-services" },
                    { title: "AI Automation", path: "/ai-automation-services" }
                ]
            }
        ]
    },
    // {
    //     title: "Case Studies",
    //     path: "/case-studies",
    //     submenu: null
    // },
    // {
    //     title: "Company",
    //     path: "/about-us",
    //     submenu: [
    //         {
    //             title: "Overview",
    //             path: "/about-us"
    //         },
    //         // {
    //         //     title: "In Media",
    //         //     path: "/in-media"
    //         // },
    //         // {
    //         //     title: "Clients & Testimonials",
    //         //     path: "/clients-testimonials"
    //         // },
    //         // {
    //         //     title: "Careers",
    //         //     path: "/careers"
    //         // },
    //         {
    //             title: "Blog",
    //             path: "/blogs"
    //         }
    //     ],
    //     isButton: true
    // }
];