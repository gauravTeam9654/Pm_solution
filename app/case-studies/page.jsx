"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudiesData } from "./data/caseStudiesData";

const caseStudies = Object.keys(caseStudiesData).map((key, index) => {
  const study = caseStudiesData[key];
  const slug = key;
  console.log(`Generated slug for ${study.title}: ${slug}`);
  return {
    ...study,
    slug,
    ctaLink: `/case-studies/${slug}`,
  };
});

const CaseStudies = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[400px] w-full">
        <Image
          src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749119985/casestudy_acqst5.avif"
          alt="Case Studies Hero"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
          <div className="text-center text-white max-w-3xl mx-auto px-6">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Our Case Studies
            </h1>
            <p className="text-lg md:text-xl">
              Discover how we empower businesses with innovative solutions
              across industries
            </p>
          </div>
        </div>
      </div>

      {/* Case Studies Section */}
      <div className="py-8">
        <div className="max-w-[1600px] mx-auto mb-8 px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Explore our portfolio of successful projects across various
            industries and technologies.
          </p>
        </div>

        {/* Case Studies List */}
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1  px-4 md:px-8">
            {caseStudies.map((study, index) => (
              <div
                key={study.id}
                className="bg-white border border-gray-100   overflow-hidden  transition-shadow duration-300"
                onMouseEnter={() => setHoveredCard(study.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div
                  className={`md:flex ${
                    index % 2 === 0 ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Image */}
                  <div className="md:w-1/2 h-[400px] md:h-[500px] relative">
                    <Image
                      src={study.heroImage}
                      alt={study.title}
                      fill
                      className="object-cover transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority={index === 0}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-10 md:w-1/2">
                    <span className="inline-block bg-yellow-100 text-yellow-700 text-sm px-4 py-2  mb-4">
                      {study.category}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                      {study.title}
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                      {study.sections?.synopsis?.content}
                    </p>
                    <div className="mb-6">
                      <div className="text-sm text-gray-500 mb-2">
                        Technologies
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {study.technologies?.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="bg-gray-50 text-gray-600 text-sm px-3 py-1 rounded border"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link
                      href={study.ctaLink}
                      className="inline-flex items-center bg-yellow-600 text-white px-6 py-3 rounded-md hover:bg-yellow-700 transition-colors duration-200 text-base font-medium"
                    >
                      {index === 0
                        ? "Explore Our Flagship Project"
                        : "Explore This Project"}
                      <ArrowRight size={20} className="ml-2" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudies;
