"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { clientData } from "@/data/clientData";

const WeWorkWith = () => {
  const [activeTab, setActiveTab] = useState("Startups");

  return (
    <section className="bg-subtle">
      <div className="flex flex-col lg:flex-row  lg:min-h-[750px] container mx-auto">
        {/* Left Content */}
        <div className="w-full lg:w-1/2 px-4 lg:px-16 py-8 lg:py-16 flex flex-col justify-center">
          <div className="lg:mb-12 md:mb-8 mb-4">
            <h2 className="text-2xl md:text-5xl font-bold text-body lg:mb-6 mb-2 relative">
              Who We Partner With
            </h2>
            <p className="text-lg md:text-xl text-muted font-semibold">
              We collaborate with startups, enterprises, and agencies to deliver
              tailored tech solutions that drive growth and innovation.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center lg:justify-start lg:mb-4 mb-6">
            <div className="flex w-full   p-2 md:rounded-xl lg:border shadow gap-1">
              {clientData.map((tab) => (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex-1 px-4 py-3 rounded-lg font-semibold text-md md:lg transition-all duration-200 ${
                    activeTab === tab.name
                      ? " text-muted shadow-sm bg-accent text-on-color"
                      : "text-muted dark:text-secondary hover:bg-subtle "
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>

          {/* Image for MD screens - positioned between tabs and content */}
          <div className="lg:hidden ">
            {clientData.map(
              (tab) =>
                activeTab === tab.name && (
                  <div
                    key={tab.name}
                    className="relative h-[400px] rounded-2xl overflow-hidden"
                  >
                    <Image
                      src={tab.content.image}
                      alt={`${tab.name} Team - Professional collaboration and innovation`}
                      fill
                      className="object-cover"
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      quality={85}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--background)]/10 dark:to-[var(--background)]/30"></div>
                  </div>
                )
            )}
          </div>

          {/* Tab Content */}
          {clientData.map(
            (tab) =>
              activeTab === tab.name && (
                <div
                  key={tab.name}
                  className="p-4 py-2  md:p-8 md:rounded-2xl  dark:bg-subtle lg:border"
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-body mb-3">
                    {tab.content.title}
                  </h3>
                  <p className="text-muted mb-6 font-semibold text-lg">
                    {tab.content.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {tab.content.services.map((service, index) => (
                      <div key={index} className="flex items-start">
                        <div className="flex-shrink-0 mt-1 mr-3">
                          <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                          </div>
                        </div>
                        <span className="text-muted font-semibold">
                          {service}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <div className="px-4 py-3 rounded-md border w-full flex items-center justify-between">
                      <p className="text-4xl font-bold text-accent">
                        {tab.content.projects}+
                      </p>
                      <p className="text-lg font-semibold text-muted">
                        PROJECTS
                      </p>
                    </div>
                  </div>

                  {/* Link to related page */}
                  <Link
                    href={tab.content.link}
                    className="inline-block text-accent font-semibold text-lg hover:text-accent/80 transition-colors underline underline-offset-4 decoration-2 hover:decoration-accent/60"
                  >
                    {tab.content.linkText} →
                  </Link>
                </div>
              )
          )}
        </div>

        {/* Right Image - Only visible on LG screens and up */}
        <div className="hidden lg:block w-full lg:w-1/2 relative">
          {clientData.map(
            (tab) =>
              activeTab === tab.name && (
                <div key={tab.name} className="relative h-full">
                  <Image
                    src={tab.content.image}
                    alt={`${tab.name} Team - Professional collaboration and innovation`}
                    fill
                    className="object-contain "
                    loading="lazy"
                    sizes="50vw"
                    quality={85}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--background)]/10 dark:to-[var(--background)]/30"></div>
                </div>
              )
          )}
        </div>
      </div>
    </section>
  );
};

export default WeWorkWith;
