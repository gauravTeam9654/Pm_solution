"use client";

import React from "react";
import { Star } from "lucide-react";
import Image from "next/image";

const TestimonialCard = ({
  testimonial = "A seamless experience from start to finish. Their attention to detail is unmatched!",
  authorName = "Chad Solomon",
  authorImage = "/client/chad.jpg",
  rating1 = 4,
  platform1 = "G2",
  totalStars1 = 5,
  rating2 = 4,
  platform2 = "Clutch",
  totalStars2 = 5,
  companyLogo = "/api/placeholder/40/40",
  partnerImages = [
    "partner/micrsoftpartner.svg",
    "partner/partneraws.svg",
    "partner/partnerclutch.svg",
    "partner/partnergoogle.svg",
  ],
}) => {
  const renderStars = (rating, total) => {
    return Array.from({ length: total }, (_, index) => (
      <Star
        key={index}
        size={16}
        className={`${
          index < Math.floor(rating)
            ? "fill-orange-400 text-orange-400"
            : "fill-gray-200 text-gray-200"
        }`}
      />
    ));
  };

  return (
    <div className="flex items-center justify-center md:p-4  lg:p-8 rounded-2xl relative  ">
      {/* Decorative elements */}
      <div className="absolute top-8 left-8 opacity-20">
        <div className="w-12 h-12 border-2 border-orange-400 border-dashed rounded-full"></div>
      </div>

      {/* Main card container */}
      <div className="relative max-w-md w-full">
        {/* Company logo */}
        {/* <div className="absolute -top-4 -left-4 z-10">
          <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center transform rotate-12 shadow-lg">
            <svg
              className="w-8 h-8 text-orange-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm5-18v4h3V3h-3z" />
            </svg>
          </div>
        </div> */}

        {/* White card */}
        <div className="bg-white rounded-2xl pt-6 pb-0 shadow-xl relative z-0 border-t-6 border-amber-400">
          {/* Author image */}
          <div className="flex justify-center lg:-mt-24 mb-4">
            <div className="w-32 h-32 rounded-t-full rounded-b-full  overflow-hidden border-2 border-white shadow-lg">
              <Image
                src={authorImage}
                alt={authorName}
                width={110}
                height={110}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Testimonial content */}
          <div className="text-center mb-4">
            <p className="text-gray-700 text-base leading-relaxed mb-4">
              "{testimonial}"
            </p>
            <p className="text-gray-800 font-semibold">- {authorName}</p>
          </div>

          {/* Ratings */}
          <div className="flex gap-4 justify-between md:px-6 px-2 bg-gradient-to-r from-gray-50 to-gray-50 p-4 rounded-lg shadow-sm">
            <div className=" border-r w-[50%]">
              <div className="flex  gap-1 mb-1">
                {renderStars(rating1, totalStars1)}
              </div>
              <p className="text-sm text-gray-600 font-medium">
                Rated {rating1} / stars on {platform1}
              </p>
            </div>

            <div className="  w-[50%]">
              <div className="flex  gap-1 mb-1">
                {renderStars(rating2, totalStars2)}
              </div>
              <p className="text-sm text-gray-600 font-medium">
                Rated {rating1} / stars on {platform2}
              </p>
            </div>
          </div>
        </div>

        {/* Partners section */}
        <div className="mt-2 relative overflow-hidden">
          <div className="flex items-center justify-center  flex-wrap gap-2">
            {partnerImages.map((image, index) => (
              <div key={index} className="flex-shrink-0">
                <Image
                  src={image}
                  alt={`Partner ${index + 1}`}
                  width={90}
                  height={60}
                  className="h-24 object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
