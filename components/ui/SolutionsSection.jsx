"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function SolutionsSection() {
  const solutions = [
    {
      id: 1,
      title: "CRM",
      description:
        "Streamline customer relationships and improve sales processes with our comprehensive CRM solution.",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748860734/crm_e2felo.avif",
      slug: "/crm-systems-services",
    },
    {
      id: 2,
      title: "Workforce Management",
      description:
        "Efficiently manage your workforce with smart scheduling and productivity tools.",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748860742/workforce_sjbah1.avif",
      slug: "/workforce-management-services",
    },

    {
      id: 3,
      title: "Agency-Focused Services",
      description:
        "Empower agencies with tailored solutions to streamline operations and boost client success.",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748860734/hrmangment_rdvvkc.avif",
      slug: "/agency-focused-services",
      // featured: true,
    },

    {
      id: 4,
      title: "Supply Chain Management",
      description:
        "End-to-end supply chain visibility and optimization for your business.",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748860733/supplychain_aykzrq.avif",
      slug: "/supply-chain-services",
    },

    {
      id: 5,
      title: "Digital Transformation Services",
      description:
        "Accelerate business growth with innovative digital solutions and automation strategies.",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748860734/Fleetmangment_h9etzj.avif",
      slug: "/digital-transformation-services",
    },

    {
      id: 6,
      title: "Content Management",
      description:
        "Scale your online business with integrated e-commerce platforms and payment solutions.",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748860735/contentmangment_rwxzvn.avif",
      slug: "/payment-integration-services",
    },
    {
      id: 7,
      title: "Assets Management",
      description:
        "Grow your brand with data-driven digital marketing strategies and automation.",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748860735/assetmangment_qumcgg.avif",
      slug: "/finance-services",
    },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: solutions.map((solution, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: solution.title,
        description: solution.description,
        image: solution.image,
        url: `https://yourdomain.com${solution.slug}`,
      },
    })),
  };

  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden px-4 py-8 md:px-8 md:py-16 lg:px-8 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="container mx-auto">
        <header className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Solutions We Deliver
          </h2>
          <p className="text-xl md:text-2xl font-semibold text-gray-300 max-w-4xl mx-auto">
            From startups to enterprises, our focus is delivering measurable
            results - faster.
          </p>
        </header>

        <div className="relative">
          <div className="flex overflow-x-auto pb-8 gap-6 scroll-smooth hide-scrollbar px-4">
            {solutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}

function SolutionCard({ solution }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link href={solution.slug} className="flex-shrink-0">
      <motion.div
        className="relative flex-shrink-0"
        initial={{ width: "330px" }}
        whileHover={{
          width: "400px",
          zIndex: 10,
        }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          mass: 0.5,
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <motion.div
          className="rounded-2xl overflow-hidden h-96 relative bg-white shadow-xl"
          initial={{ borderRadius: 16, y: 0 }}
          whileHover={{
            borderRadius: 20,
            y: -12,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)",
          }}
          transition={{ duration: 0.3 }}
        >
          <Image
            src={solution.image}
            alt={`${solution.title} solution illustration`}
            fill
            sizes="(max-width: 768px) 100vw, 350px"
            className="object-cover"
            loading="lazy"
            quality={85}
          />

          {/* Enhanced gradient overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"
            initial={{ opacity: 0.7 }}
            whileHover={{ opacity: 0.3 }}
            transition={{ duration: 0.3 }}
          />

          {/* White info card that slides down */}
          <motion.div
            className="absolute top-0 left-0 right-0 bg-white p-8 shadow-lg"
            initial={{ y: -120, opacity: 0 }}
            animate={{
              y: isHovered ? 0 : -120,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 25,
              delay: isHovered ? 0.1 : 0,
            }}
          >
            <h3 className="font-bold text-xl text-gray-800 mb-3">
              {solution.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              {solution.description}
            </p>

            {solution.featured && (
              <motion.button
                className="flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                whileHover={{ x: 6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400 }}
                aria-label={`Learn more about ${solution.title}`}
              >
                Learn more
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  ></path>
                </svg>
              </motion.button>
            )}
          </motion.div>

          <motion.div
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6"
            initial={{ opacity: 1 }}
            animate={{ opacity: isHovered ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-white font-semibold text-lg mb-1 truncate">
              {solution.title}
            </h3>
            <p className="text-white/80 text-sm line-clamp-2">
              {solution.description.substring(0, 60)}...
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </Link>
  );
}
