"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqData = [
    {
      question: "What services do you offer?",
      answer:
        "We offer a comprehensive range of services including web development, mobile app development, UI/UX design, digital marketing, SEO optimization, cloud solutions, and IT consulting. Our team of experts can help transform your digital presence and streamline your business operations with cutting-edge technology solutions.",
    },
    {
      question: "How long does it typically take to complete a project?",
      answer:
        "Project timelines vary depending on scope and complexity. A simple website may take 2-4 weeks, while complex applications can take 3-6 months. During our initial consultation, we'll provide a detailed timeline based on your specific requirements. We pride ourselves on delivering projects on schedule without compromising quality.",
    },
    {
      question: "What is your pricing structure?",
      answer:
        "We offer flexible pricing models including fixed-price contracts, time and material arrangements, and retainer-based services. After understanding your project requirements, we provide transparent quotes with no hidden costs. We work with businesses of all sizes and can create customized packages to fit your budget while meeting your objectives.",
    },
    {
      question: "Do you provide support after the project is completed?",
      answer:
        "Absolutely! We offer comprehensive post-launch support and maintenance packages. Our standard support includes 3 months of free technical assistance, bug fixes, and minor updates. For ongoing needs, we provide affordable maintenance plans with priority support, regular updates, security monitoring, and performance optimization.",
    },
    {
      question: "How do you ensure the security of my website/application?",
      answer:
        "Security is our top priority. We implement industry-standard security protocols including SSL encryption, secure authentication systems, regular security audits, and protection against common vulnerabilities. For e-commerce and data-sensitive applications, we implement additional layers of security and ensure compliance with relevant data protection regulations like GDPR.",
    },
    {
      question: "Can you help improve my existing website/application?",
      answer:
        "Yes, we specialize in optimizing and upgrading existing digital assets. Our team can conduct a comprehensive audit of your current platform, identify areas for improvement, and implement changes to enhance performance, user experience, and functionality. Whether it's a design refresh, performance optimization, or adding new features, we can help modernize your digital presence.",
    },
    {
      question: "What makes your company different from other agencies?",
      answer:
        "Our difference lies in our approach: we focus on understanding your business goals first, then leverage technology to achieve them. We combine technical expertise with industry knowledge to deliver solutions that drive real business growth. Our collaborative process ensures transparent communication throughout, and we measure our success by your results, not just project completion.",
    },
    {
      question: "Do you offer Web3 and blockchain development services?",
      answer:
        "Yes, we specialize in Web3 and blockchain development, including decentralized applications (dApps), NFT platforms, DeFi solutions, and blockchain integrations. Our team is proficient in technologies like Ethereum, Solidity, Solana, and Polkadot, ensuring secure and scalable solutions tailored to your Web3 goals.",
    },
    {
      question: "Can you develop smart contracts for my project?",
      answer:
        "Absolutely! We design, develop, and audit smart contracts for various blockchain platforms. Our process includes writing secure Solidity or Rust code, rigorous testing, and third-party audits to ensure reliability and security. We also provide deployment and integration support for seamless operation on your chosen blockchain.",
    },
    {
      question: "What is your approach to mobile app development?",
      answer:
        "We develop cross-platform and native mobile apps for iOS and Android using frameworks like React Native, Flutter, and Swift/Kotlin. Our process involves user-centric design, agile development, and thorough testing to deliver high-performance apps that align with your business objectives and provide excellent user experiences.",
    },
    {
      question: "How do you handle scalability in web development projects?",
      answer:
        "We design web applications with scalability in mind, using modern frameworks like Next.js, React, and Node.js, combined with cloud solutions like AWS or Azure. We implement microservices architecture, load balancing, and caching strategies to ensure your application performs efficiently as user demand grows.",
    },
    {
      question: "Can you integrate AI or machine learning into my application?",
      answer:
        "Yes, we offer AI and machine learning integration services, including predictive analytics, natural language processing, and computer vision. Our team leverages tools like TensorFlow, PyTorch, and cloud-based AI services to build intelligent features that enhance your application's capabilities and user engagement.",
    },
    {
      question: "Do you provide custom API development and integration?",
      answer:
        "Yes, we create custom APIs and integrate third-party APIs to enhance your application's functionality. Whether it's connecting to payment gateways, social media platforms, or other services, we ensure seamless integration with secure, well-documented, and scalable APIs tailored to your needs.",
    },
    {
      question: "Can you assist with NFT marketplace development?",
      answer:
        "Absolutely! We build custom NFT marketplaces with features like minting, trading, and wallet integration. Our solutions support Ethereum, Polygon, and other blockchains, with a focus on user-friendly interfaces, secure transactions, and compliance with industry standards.",
    },
    {
      question:
        "How do you ensure cross-browser compatibility in web development?",
      answer:
        "We test our web applications across major browsers like Chrome, Firefox, Safari, and Edge to ensure consistent performance and appearance. We use modern tools like BrowserStack, adhere to web standards, and implement responsive design to provide a seamless experience across devices and browsers.",
    },
    {
      question: "What is your process for testing and quality assurance?",
      answer:
        "Our QA process includes unit testing, integration testing, and user acceptance testing to ensure your application is bug-free and performs as expected. We use automated testing tools and manual testing to cover functionality, performance, security, and usability, delivering a polished product.",
    },
  ];

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-subtle px-4 py-6 md:px-8 md:py-12 lg:px-8 lg:py-16">
      <div className="container mx-auto">
        <div className="mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-body mb-6 relative animate-fade-in">
            FAQ
          </h2>
          <p className="text-muted">
            Find answers to common questions about our services, process, and
            solutions. If you can't find what you're looking for, please contact
            our support team.
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`border rounded-lg transition-all duration-300 ${
                openIndex === index
                  ? "border-grayo-200 bg-gray-50"
                  : "border-gray-200 bg-main"
              }`}
            >
              <button
                className="flex justify-between items-center w-full p-5 text-left focus:outline-none"
                onClick={() => toggleQuestion(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span
                  className={`font-medium text-lg ${
                    openIndex === index ? "text-accent" : "text-muted"
                  }`}
                >
                  {faq.question}
                </span>
                <span className="text-accent ml-6 flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp size={20} />
                  ) : (
                    <ChevronDown size={20} />
                  )}
                </span>
              </button>

              <div
                id={`faq-answer-${index}`}
                className={`transition-all duration-300 overflow-hidden ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="p-5 pt-0 text-gray-600 border-t border-gray-100">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted mb-6">
            Still have questions? We're here to help!
          </p>
          <Link href="/contact-us">
            <button className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-accent transition-colors duration-300">
              Contact Support
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
