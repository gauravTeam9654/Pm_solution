"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";

const page = () => {
  const paymentProcesses = [
    {
      title: "Payment Requirements Analysis",
      description:
        "We analyze your business needs to identify the best payment gateways, including PayPal, Stripe, Authorize.Net, Square, Amazon Pay, 2Checkout, Adyen, Braintree, Payoneer, and cryptocurrency.",
    },
    {
      title: "Gateway Integration Design",
      description:
        "We design secure and scalable payment architectures for seamless integration with your platforms.",
    },
    {
      title: "Payment System Development",
      description:
        "Our developers implement robust payment systems supporting a wide range of gateways and cryptocurrency options.",
    },
    {
      title: "Security & Compliance Testing",
      description:
        "We conduct rigorous testing to ensure PCI-DSS compliance, secure transactions, and fraud prevention.",
    },
    {
      title: "Payment System Launch",
      description:
        "We deploy your payment integrations with optimized performance and monitoring tools.",
    },
    {
      title: "Ongoing Support & Optimization",
      description:
        "We provide maintenance, updates, and performance enhancements to keep your payment systems secure and efficient.",
    },
  ];

  return (
    <div className="min-h-screen">
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749036304/paymentintregation_vkgtkx.jpg"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Payment-integration-services", path: null },
        ]}
        title="Payment Integration Services"
        description="Streamline your transactions with our secure and scalable payment integration solutions. We support PayPal, Stripe, Authorize.Net, Square, Amazon Pay, 2Checkout, Adyen, Braintree, Payoneer, UPI, cryptocurrency, and more."
        ctaText="Start Your Payment Integration"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Payment Integration CTA clicked")}
      />

      {/* Enhanced Professional Payment Solutions Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-main">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              Comprehensive Payment Integration Solutions
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Our expertly crafted solutions support a wide range of payment
              gateways and cryptocurrency, ensuring secure, scalable, and
              seamless transactions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "PayPal",
                description:
                  "Integrate PayPal for secure, global transactions with support for multiple currencies and buyer protection.",
                icon: (
                  <svg
                    className="w-8 h-8 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ),
              },
              {
                title: "Stripe",
                description:
                  "Enable Stripe for versatile payment processing, including credit cards, subscriptions, and localized payment methods.",
                icon: (
                  <svg
                    className="w-8 h-8 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                ),
              },
              {
                title: "Authorize.Net",
                description:
                  "Implement Authorize.Net for reliable payment processing with advanced fraud detection and recurring billing.",
                icon: (
                  <svg
                    className="w-8 h-8 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                ),
              },
              //   {
              //     title: "Square",
              //     description:
              //       "Integrate Square for in-person and online payments with seamless POS and e-commerce functionality.",
              //     icon: (
              //       <svg
              //         className="w-8 h-8 text-gray-900"
              //         fill="none"
              //         stroke="currentColor"
              //         viewBox="0 0 24 24"
              //         xmlns="http://www.w3.org/2000/svg"
              //       >
              //         <path
              //           strokeLinecap="round"
              //           strokeLinejoin="round"
              //           strokeWidth="2"
              //           d="M3 10h18M3 14h18m-9-9v18m-7-4h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              //         />
              //       </svg>
              //     ),
              //   },
              {
                title: "Amazon Pay",
                description:
                  "Offer Amazon Pay for a trusted, fast checkout experience leveraging Amazon’s secure payment infrastructure.",
                icon: (
                  <svg
                    className="w-8 h-8 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                ),
              },
              {
                title: "2Checkout",
                description:
                  "Use 2Checkout for global e-commerce payments with support for subscriptions and multiple payment methods.",
                icon: (
                  <svg
                    className="w-8 h-8 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012-2v-2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ),
              },
              //   {
              //     title: "Adyen",
              //     description:
              //       "Integrate Adyen for unified commerce, supporting online, mobile, and in-store payments with global reach.",
              //     icon: (
              //       <svg
              //         className="w-8 h-8 text-gray-900"
              //         fill="none"
              //         stroke="currentColor"
              //         viewBox="0 0 24 24"
              //         xmlns="http://www.w3.org/2000/svg"
              //       >
              //         <path
              //           strokeLinecap="round"
              //           strokeLinejoin="round"
              //           strokeWidth="2"
              //           d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
              //         />
              //       </svg>
              //     ),
              //   },
              {
                title: "Braintree",
                description:
                  "Enable Braintree for flexible, secure payments with support for PayPal, cards, and digital wallets.",
                icon: (
                  <svg
                    className="w-8 h-8 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ),
              },
              {
                title: "Payoneer",
                description:
                  "Integrate Payoneer for cross-border payments, enabling businesses to pay and get paid globally with ease.",
                icon: (
                  <svg
                    className="w-8 h-8 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2m7-5a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                ),
              },
              {
                title: "UPI Integration",
                description:
                  "Enable fast UPI payments with compatibility for BHIM, Google Pay, PhonePe, and other Indian platforms.",
                icon: (
                  <svg
                    className="w-8 h-8 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ),
              },
              {
                title: "Cryptocurrency Payments",
                description:
                  "Accept Bitcoin, Ethereum, and other cryptocurrencies with secure blockchain-based payment systems.",
                icon: (
                  <svg
                    className="w-8 h-8 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                ),
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-3 bg-gray-100 rounded-full group-hover:bg-gray-200 transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="space-y-16">
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="payment-integration-process"
          title="Our Payment Integration Process"
          description="Our streamlined workflow ensures secure and efficient payment system development."
          processes={paymentProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
