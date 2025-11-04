"use client";
import React from "react";
import Link from "next/link";
import {
  Smartphone,
  Globe,
  Code,
  Cloud,
  Layers,
  CheckCircle,
  ShoppingCart,
  ArrowUpRight,
} from "lucide-react";
import { servicesData } from "@/data/servicesData";
import GradientButton from "./GradientButton";

// Icon mapping component
const ServiceIcon = ({ name }) => {
  const icons = {
    Smartphone: <Smartphone className="w-10 h-10 text-white" />,
    Globe: <Globe className="w-10 h-10 text-white" />,
    Code: <Code className="w-10 h-10 text-white" />,
    Cloud: <Cloud className="w-10 h-10 text-white" />,
    Layers: <Layers className="w-10 h-10 text-white" />,
    CheckCircle: <CheckCircle className="w-10 h-10 text-white" />,
    ShoppingCart: <ShoppingCart className="w-10 h-10 text-white" />,
  };
  return icons[name] || null;
};

// Service Card Component
const ServiceCard = ({ service }) => {
  return (
    <Link href={service.link} className="group block">
      <div className="flex flex-col justify-between rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition-all duration-300 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800">
        {/* Icon Section */}
        <div className="flex items-center justify-center p-6 bg-black/10">
          <div className="rounded-full p-4 bg-white/20 backdrop-blur-sm">
            <ServiceIcon name={service.icon} />
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 bg-white dark:bg-gray-900">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-orange-600 transition-colors">
            {service.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 font-medium mb-4">
            {service.description}
          </p>
          <ul className="space-y-2 mb-4">
            {service.points.map((point, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <span className="w-3 h-3 bg-orange-500 rounded-full mt-1"></span>
                <span className="text-gray-700 dark:text-gray-200 font-semibold">
                  {point}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex justify-end">
            <ArrowUpRight className="w-5 h-5 text-orange-600 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};

// Main Component with Sticky Left Section
const OurServices = () => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto flex flex-col lg:flex-row gap-12">
        {/* Left Section - Sticky */}
        <div className="lg:w-5/12 flex flex-col justify-start lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)] space-y-6">
          <h1 className="text-lg font-semibold text-orange-500">
            What we offer?
          </h1>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
            Discover Our Expert Services
          </h2>
          <p className="text-gray-700 dark:text-gray-300 font-medium text-lg">
            From innovative app development to robust eCommerce solutions, our
            comprehensive services are designed to meet your unique business
            needs and drive success.
          </p>

          <div className="p-6 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 rounded-xl text-white shadow-lg">
            <h3 className="text-2xl font-bold mb-3">Why Choose Us?</h3>
            <p className="mb-3">
              With over a decade of industry expertise, we've empowered more than{" "}
              <span className="font-bold">150+ businesses</span> to transform
              their operations and scale with confidence.
            </p>
            <p className="italic mb-3">"Delivering excellence, one project at a time."</p>
            <p className="mb-4">
              Whether you're a startup aiming for rapid growth or an established
              enterprise seeking innovation, we provide end-to-end support
              tailored to your unique journey.
            </p>
            <GradientButton text="CONTACT US" width="full" showArrow={true} />
          </div>
        </div>

        {/* Right Section - Services Grid */}
        <div className="lg:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesData.map((service, idx) => (
            <ServiceCard key={idx} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
