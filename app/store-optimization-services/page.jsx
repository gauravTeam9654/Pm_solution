"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";
import Image from "next/image";
import Link from "next/link";
const page = () => {
  const optimizationProcesses = [
    {
      title: "Store Audit & Analysis",
      description:
        "We conduct a comprehensive audit of your online store to identify performance bottlenecks, UX issues, and SEO opportunities.",
    },
    {
      title: "Strategy Development",
      description:
        "We design a tailored optimization strategy focusing on conversion rates, site speed, and user engagement.",
    },
    {
      title: "UI/UX Enhancements",
      description:
        "Our team implements intuitive designs and seamless navigation to improve user experience and retention.",
    },
    {
      title: "SEO & Content Optimization",
      description:
        "We optimize product pages, metadata, and content to boost search engine rankings and organic traffic.",
    },
    {
      title: "Performance Testing",
      description:
        "We test load times, mobile responsiveness, and functionality to ensure a high-performing store.",
    },
    {
      title: "Continuous Monitoring & Updates",
      description:
        "We provide ongoing analytics and updates to keep your store optimized and competitive.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749036303/storeoptimize_lbvdly.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Store-optimization-services", path: null },
        ]}
        title="Store Optimization Services"
        description="Boost your e-commerce performance with our tailored store optimization solutions, designed to enhance user experience, increase conversions, and maximize ROI."
        ctaText="Optimize Your Store Now"
        ctaIcon={true}
        rightSideImage="/api/placeholder/700/900"
        onCtaClick={() => console.log("Store Optimization CTA clicked")}
      />

      {/* Enhanced Store Optimization Solutions Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
              Advanced Store Optimization Solutions
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-3xl mx-auto">
              Our data-driven optimization services enhance your e-commerce
              store’s performance, from user experience to search engine
              visibility, ensuring higher conversions and customer satisfaction.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Conversion Rate Optimization",
                description:
                  "Increase sales with targeted strategies to improve checkout flows, CTAs, and user engagement.",
                icon: (
                  <svg
                    className="w-10 h-10 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                ),
              },
              {
                title: "SEO Optimization",
                description:
                  "Boost organic traffic with keyword-rich content, optimized product pages, and technical SEO improvements.",
                icon: (
                  <svg
                    className="w-10 h-10 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                ),
              },
              {
                title: "Site Speed Optimization",
                description:
                  "Enhance performance with faster load times, optimized images, and efficient code structures.",
                icon: (
                  <svg
                    className="w-10 h-10 text-blue-600"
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
                title: "Mobile Optimization",
                description:
                  "Ensure a seamless mobile experience with responsive designs and touch-friendly navigation.",
                icon: (
                  <svg
                    className="w-10 h-10 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 3v18m14-18v18m-7-2v-2m0-12v-2"
                    />
                  </svg>
                ),
              },
              {
                title: "Analytics & Insights",
                description:
                  "Leverage data analytics to track performance, user behavior, and optimize for better results.",
                icon: (
                  <svg
                    className="w-10 h-10 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2V9a2 2 0 00-2-2h-2a2 2 0 00-2 2v10"
                    />
                  </svg>
                ),
              },
              {
                title: "A/B Testing",
                description:
                  "Run A/B tests to identify the most effective designs, layouts, and content for your audience.",
                icon: (
                  <svg
                    className="w-10 h-10 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 7h12m0 0l-4-4m4 4l-4 4m-12 4h12m0 0l-4 4m4-4l-4-4"
                    />
                  </svg>
                ),
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-gray-100 rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200"
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-gray-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why KatchinTech is the Best Choice for Store Optimization */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Why KatchinTech is Your Best Choice
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                At KatchinTech, we combine expertise, innovation, and a
                client-centric approach to deliver unparalleled store
                optimization services. Here’s why businesses trust us:
              </p>
              <ul className="space-y-4">
                {[
                  {
                    title: "Proven Expertise",
                    description:
                      "With years of experience, we optimize e-commerce stores across industries, driving measurable results.",
                  },
                  {
                    title: "Tailored Solutions",
                    description:
                      "We craft custom strategies to meet your unique business goals, ensuring maximum ROI.",
                  },
                  {
                    title: "Cutting-Edge Technology",
                    description:
                      "We leverage the latest tools and analytics to keep your store ahead of the competition.",
                  },
                  {
                    title: "Dedicated Support",
                    description:
                      "Our team provides ongoing support and insights to maintain peak performance.",
                  },
                ].map((reason, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <svg
                      className="w-6 h-6 text-accent flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {reason.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {reason.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-12">
                <Link
                  href={"/contact-us"}
                  className="mt-8 px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors duration-300"
                >
                  Get Started with KatchinTech
                </Link>
              </div>
            </div>

            <div className="relative">
              <Image
                src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750739311/storeoptmize_fee3pj.jpg"
                alt="KatchinTech Store Optimization"
                className="w-auto h-[100%] lg:h-[800px] object-cover"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                // sizes="(max-width: 1024px) 100vw, 800px"
                srcSet="
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750739311/storeoptmize_fee3pj.jpg 320w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750739311/storeoptmize_fee3pj.jpg 640w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750739311/storeoptmize_fee3pj.jpg 1280w"
                width="1280"
                height="800"
                quality={75}
              />

              <div className="absolute inset-0 bg-accent opacity-10 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-20">
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="store-optimization-process"
          title="Our Store Optimization Process"
          description="Our proven process ensures your e-commerce store achieves peak performance and customer satisfaction."
          processes={optimizationProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
