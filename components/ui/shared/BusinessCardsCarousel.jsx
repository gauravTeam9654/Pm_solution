// "use client";
// import React, { useState, useEffect, useRef } from "react";

// const BusinessCardsCarousel = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const cardsWrapperRef = useRef(null);
//   const containerRef = useRef(null);

//   const cardData = [
//     {
//       title: "Startups",
//       subtitle: "Innovative Solutions for New Ventures",
//       image:
//         "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       description:
//         "Accelerate your startup journey with cutting-edge technology solutions designed for rapid growth and scalability.",
//       features: [
//         "MVP Development",
//         "Rapid Prototyping",
//         "Scalable Architecture",
//         "Cost-Effective Solutions",
//         "Market Validation Tools",
//       ],
//       additionalInfo:
//         "Perfect for entrepreneurs looking to bring innovative ideas to market quickly and efficiently.",
//     },
//     {
//       title: "Digital Agencies",
//       subtitle: "Comprehensive Digital Marketing Solutions",
//       image:
//         "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       description:
//         "Empower your digital agency with advanced tools and platforms to deliver exceptional results for your clients.",
//       features: [
//         "White-Label Solutions",
//         "Client Management Systems",
//         "Analytics Dashboards",
//         "Multi-Client Platforms",
//         "Automated Reporting",
//       ],
//       additionalInfo:
//         "Streamline your agency operations and scale your client services effectively.",
//     },
//     {
//       title: "Enterprises",
//       subtitle: "Enterprise-Grade Technology Solutions",
//       image:
//         "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       description:
//         "Robust, secure, and scalable solutions designed to meet the complex needs of large organizations.",
//       features: [
//         "Custom Software Development",
//         "Legacy System Integration",
//         "Enterprise Security",
//         "Advanced Analytics",
//         "Cloud Migration",
//       ],
//       additionalInfo:
//         "Transform your enterprise operations with cutting-edge technology and strategic innovation.",
//     },
//     {
//       title: "E-commerce",
//       subtitle: "Next-Generation Online Stores",
//       image:
//         "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       description:
//         "Build powerful online stores that drive sales and provide exceptional customer experiences.",
//       features: [
//         "Custom Shopping Platforms",
//         "Payment Integration",
//         "Inventory Management",
//         "Mobile Commerce",
//         "Analytics & Insights",
//       ],
//       additionalInfo:
//         "Maximize your online revenue with optimized e-commerce solutions.",
//     },
//     {
//       title: "Healthcare",
//       subtitle: "Digital Health Solutions",
//       image:
//         "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       description:
//         "Secure, compliant healthcare technology solutions that improve patient care and operational efficiency.",
//       features: [
//         "HIPAA Compliant Systems",
//         "Patient Management",
//         "Telemedicine Platforms",
//         "Electronic Health Records",
//         "Medical Device Integration",
//       ],
//       additionalInfo:
//         "Revolutionize healthcare delivery with innovative digital solutions.",
//     },
//     {
//       title: "Education",
//       subtitle: "Learning Management Systems",
//       image:
//         "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       description:
//         "Transform education with interactive learning platforms and comprehensive management systems.",
//       features: [
//         "Learning Management Systems",
//         "Virtual Classrooms",
//         "Student Information Systems",
//         "Interactive Content",
//         "Progress Analytics",
//       ],
//       additionalInfo:
//         "Enhance learning experiences with modern educational technology.",
//     },
//   ];

//   const cardWidth = 350 + 32; // card width + gap

//   const getVisibleCards = () => {
//     if (typeof window !== "undefined") {
//       return Math.floor((window.innerWidth - 64) / cardWidth);
//     }
//     return 3;
//   };

//   // Duplicate cards for infinite scrolling
//   const extendedCardData = [...cardData, ...cardData, ...cardData];

//   // Auto-scroll functionality
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => {
//         const nextIndex = prev + 1;
//         if (nextIndex >= cardData.length * 2) {
//           if (cardsWrapperRef.current) {
//             cardsWrapperRef.current.style.transition = "none";
//             cardsWrapperRef.current.style.transform = `translateX(-${
//               cardData.length * cardWidth
//             }px)`;
//             setTimeout(() => {
//               cardsWrapperRef.current.style.transition =
//                 "transform 0.5s ease-out";
//             }, 0);
//             return cardData.length;
//           }
//         }
//         return nextIndex;
//       });
//     }, 9000);

//     return () => clearInterval(interval);
//   }, [cardData.length]);

//   // Handle window resize
//   useEffect(() => {
//     const handleResize = () => {
//       const visibleCards = getVisibleCards();
//       const maxIndex = cardData.length - visibleCards;
//       if (currentIndex > maxIndex) {
//         setCurrentIndex(maxIndex);
//       }
//     };

//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, [currentIndex, cardData.length]);

//   // Reset transition when looping back
//   useEffect(() => {
//     if (currentIndex === cardData.length && cardsWrapperRef.current) {
//       cardsWrapperRef.current.style.transition = "none";
//       cardsWrapperRef.current.style.transform = `translateX(0px)`;
//       setTimeout(() => {
//         cardsWrapperRef.current.style.transition = "transform 0.5s ease-out";
//         setCurrentIndex(0);
//       }, 0);
//     }
//   }, [currentIndex, cardData.length]);

//   const Card = ({ card, index }) => (
//     <div
//       key={`${card.title}-${index}`}
//       className="min-w-[350px] h-[450px] rounded-3xl overflow-hidden relative cursor-pointer transition-all duration-500 shadow-xl group"
//     >
//       <div
//         className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
//         style={{ backgroundImage: `url(${card.image})` }}
//       />

//       {/* Default Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/30 flex flex-col justify-between p-8 text-white">
//         <div>
//           <div className="text-3xl font-bold mb-2 text-shadow-lg">
//             {card.title}
//           </div>
//           <div className="text-lg opacity-90 text-shadow">{card.subtitle}</div>
//         </div>
//       </div>

//       {/* Hover Overlay */}
//       <div className="absolute inset-0 bg-white/95 backdrop-blur-sm p-8 flex flex-col justify-center opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500">
//         <h3 className="text-2xl font-bold mb-4 text-slate-800">{card.title}</h3>
//         <p className="text-base leading-relaxed mb-4 text-slate-600">
//           {card.description}
//         </p>
//         <ul className="mb-4 space-y-2">
//           {card.features.map((feature, idx) => (
//             <li key={idx} className="flex items-center text-sm text-slate-600">
//               <svg
//                 className="w-4 h-4 text-green-500 mr-3 flex-shrink-0"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M5 13l4 4L19 7"
//                 />
//               </svg>
//               {feature}
//             </li>
//           ))}
//         </ul>
//         <p className="text-sm text-slate-500">{card.additionalInfo}</p>
//       </div>
//     </div>
//   );

//   return (
//     <section className="bg-gray-50">
//       <div className="container mx-auto px-4 lg:px-8 md:py-16 py-4">
//         {/* Header */}
//         <div className="mb-12">
//           <h1 className="text-5xl font-extrabold mb-4 text-slate-800">
//             Tailored Tech for All Business Types
//           </h1>
//           <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
//             Our wide range of web app development services cater to the needs of
//             businesses of different types and sizes.
//           </p>
//         </div>

//         {/* Cards Container */}
//         <div
//           className="relative overflow-x-auto py-4 scrollbar-thin scrollbar-thumb-slate-400 scrollbar-track-gray-200 scrollbar-thumb-rounded-full"
//           ref={containerRef}
//         >
//           <div
//             ref={cardsWrapperRef}
//             className="flex gap-8 transition-transform duration-500 ease-out pb-4"
//             style={{ transform: `translateX(-${currentIndex * cardWidth}px)` }}
//           >
//             {extendedCardData.map((card, index) => (
//               <Card key={`${card.title}-${index}`} card={card} index={index} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default BusinessCardsCarousel;

"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Script from "next/script";

const BusinessCardsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsWrapperRef = useRef(null);
  const containerRef = useRef(null);

  const cardData = [
    {
      id: "startups-1",
      title: "Startups",
      subtitle: "Innovative Solutions for New Ventures",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749126925/b-stratup_t43sgl.avif",
      alt: "Startup technology solutions",
      description:
        "Accelerate your startup journey with cutting-edge technology solutions designed for rapid growth and scalability.",
      features: [
        "MVP Development",
        "Rapid Prototyping",
        "Scalable Architecture",
        "Cost-Effective Solutions",
        "Market Validation Tools",
      ],
      additionalInfo:
        "Perfect for entrepreneurs looking to bring innovative ideas to market quickly and efficiently.",
    },
    {
      id: "digital-agencies-2",
      title: "Digital Agencies",
      subtitle: "Comprehensive Digital Marketing Solutions",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749126925/b-digital_edgzc0.avif",
      alt: "Digital agency tools",
      description:
        "Empower your digital agency with advanced tools and platforms to deliver exceptional results for your clients.",
      features: [
        "White-Label Solutions",
        "Client Management Systems",
        "Analytics Dashboards",
        "Multi-Client Platforms",
        "Automated Reporting",
      ],
      additionalInfo:
        "Streamline your agency operations and scale your client services effectively.",
    },
    {
      id: "enterprises-3",
      title: "Enterprises",
      subtitle: "Enterprise-Grade Technology Solutions",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749126925/b-Enterprises_dkuleo.avif",
      alt: "Enterprise technology solutions",
      description:
        "Robust, secure, and scalable solutions designed to meet the complex needs of large organizations.",
      features: [
        "Custom Software Development",
        "Legacy System Integration",
        "Enterprise Security",
        "Advanced Analytics",
        "Cloud Migration",
      ],
      additionalInfo:
        "Transform your enterprise operations with cutting-edge technology and strategic innovation.",
    },
    {
      id: "ecommerce-4",
      title: "E-commerce",
      subtitle: "Next-Generation Online Stores",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749126925/b-ecom_wuug5g.avif",
      alt: "E-commerce platform solutions",
      description:
        "Build powerful online stores that drive sales and provide exceptional customer experiences.",
      features: [
        "Custom Shopping Platforms",
        "Payment Integration",
        "Inventory Management",
        "Mobile Commerce",
        "Analytics & Insights",
      ],
      additionalInfo:
        "Maximize your online revenue with optimized e-commerce solutions.",
    },
    {
      id: "healthcare-5",
      title: "Healthcare",
      subtitle: "Digital Health Solutions",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749126925/b-health_qbucdi.avif",
      alt: "Healthcare technology solutions",
      description:
        "Secure, compliant healthcare technology solutions that improve patient care and operational efficiency.",
      features: [
        "HIPAA Compliant Systems",
        "Patient Management",
        "Telemedicine Platforms",
        "Electronic Health Records",
        "Medical Device Integration",
      ],
      additionalInfo:
        "Revolutionize healthcare delivery with innovative digital solutions.",
    },
    {
      id: "education-6",
      title: "Education",
      subtitle: "Learning Management Systems",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749126925/b-education_x05uba.avif",
      alt: "Educational technology platforms",
      description:
        "Transform education with interactive learning platforms and comprehensive management systems.",
      features: [
        "Learning Management Systems",
        "Virtual Classrooms",
        "Student Information Systems",
        "Interactive Content",
        "Progress Analytics",
      ],
      additionalInfo:
        "Enhance learning experiences with modern educational technology.",
    },
  ];

  const cardWidth = 350 + 32;

  const getVisibleCards = () => {
    if (typeof window !== "undefined") {
      return Math.floor((window.innerWidth - 64) / cardWidth);
    }
    return 3;
  };

  const extendedCardData = [...cardData, ...cardData, ...cardData];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = prev + 1;
        if (nextIndex >= cardData.length * 2) {
          if (cardsWrapperRef.current) {
            cardsWrapperRef.current.style.transition = "none";
            cardsWrapperRef.current.style.transform = `translateX(-${
              cardData.length * cardWidth
            }px)`;
            setTimeout(() => {
              cardsWrapperRef.current.style.transition =
                "transform 0.5s ease-out";
            }, 0);
            return cardData.length;
          }
        }
        return nextIndex;
      });
    }, 9000);

    return () => clearInterval(interval);
  }, [cardData.length]);

  useEffect(() => {
    const handleResize = () => {
      const visibleCards = getVisibleCards();
      const maxIndex = cardData.length - visibleCards;
      if (currentIndex > maxIndex) {
        setCurrentIndex(maxIndex);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentIndex, cardData.length]);

  useEffect(() => {
    if (currentIndex === cardData.length && cardsWrapperRef.current) {
      cardsWrapperRef.current.style.transition = "none";
      cardsWrapperRef.current.style.transform = `translateX(0px)`;
      setTimeout(() => {
        cardsWrapperRef.current.style.transition = "transform 0.5s ease-out";
        setCurrentIndex(0);
      }, 0);
    }
  }, [currentIndex, cardData.length]);

  const Card = ({ card, index }) => (
    <article
      key={`${card.title}-${index}`}
      className="min-w-[350px] h-[450px] rounded-3xl overflow-hidden relative cursor-pointer transition-all duration-500 shadow-xl group"
      itemScope
      itemType="http://schema.org/Service"
    >
      <figure className="w-full h-full">
        <Image
          src={card.image}
          alt={card.alt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 350px"
          priority={index === 0}
        />
      </figure>

      {/* Default Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/30 flex flex-col justify-between p-8 text-white">
        <div>
          <h3
            className="text-3xl font-bold mb-2 text-shadow-lg"
            itemProp="name"
          >
            {card.title}
          </h3>
          <p className="text-lg opacity-90 text-shadow" itemProp="description">
            {card.subtitle}
          </p>
        </div>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-white/95 backdrop-blur-sm p-8 flex flex-col justify-center opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500">
        <h3 className="text-2xl font-bold mb-4 text-slate-800" itemProp="name">
          {card.title}
        </h3>
        <p
          className="text-base leading-relaxed mb-4 text-slate-600"
          itemProp="description"
        >
          {card.description}
        </p>
        <ul className="mb-4 space-y-2" itemProp="featureList">
          {card.features.map((feature, idx) => (
            <li key={idx} className="flex items-center text-sm text-slate-600">
              <svg
                className="w-4 h-4 text-green-500 mr-3 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span itemProp="itemListElement">{feature}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-slate-500" itemProp="additionalProperty">
          {card.additionalInfo}
        </p>
      </div>
    </article>
  );

  const structuredData = {
    "@context": "http://schema.org",
    "@type": "ItemList",
    itemListElement: cardData.map((card, index) => ({
      "@type": "Service",
      position: index + 1,
      name: card.title,
      description: card.description,
      image: card.image,
      additionalProperty: {
        "@type": "PropertyValue",
        name: "Features",
        value: card.features.join(", "),
      },
    })),
  };

  return (
    <section className="bg-gray-50">
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="container mx-auto px-4 lg:px-8 md:py-16 py-4">
        <header className="mb-12">
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-4 text-slate-800">
            Tailored Tech for All Business Types
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
            Our wide range of web app development services cater to the needs of
            businesses of different types and sizes.
          </p>
        </header>

        <div
          className="relative overflow-x-auto py-4 scrollbar-thin scrollbar-thumb-slate-400 scrollbar-track-gray-200 scrollbar-thumb-rounded-full"
          ref={containerRef}
          role="region"
          aria-label="Business Solutions Carousel"
        >
          <div
            ref={cardsWrapperRef}
            className="flex gap-8 transition-transform duration-500 ease-out pb-4"
            style={{ transform: `translateX(-${currentIndex * cardWidth}px)` }}
          >
            {extendedCardData.map((card, index) => (
              <Card key={`${card.title}-${index}`} card={card} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessCardsCarousel;
