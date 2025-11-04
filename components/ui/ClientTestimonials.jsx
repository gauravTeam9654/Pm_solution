"use client";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef } from "react";

export default function ClientTestimonials() {
  const scrollContainerRef = useRef(null);

 const testimonials = [
{
id: 1,
name: "Priya Mehta",
position: "COO, NovaLogix",
rating: 5,
text: "The team was highly professional and delivered beyond expectations. Their seamless coordination and attention to detail made the project a huge success.",
image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
},
{
id: 2,
name: "Ethan Clarke",
position: "Founder, CloudSynk Technologies",
rating: 5,
text: "We were impressed with their technical expertise and fast turnaround time. Their proactive communication kept us informed at every stage.",
image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=400&q=80",
},
{
id: 3,
name: "Sofia Martinez",
position: "Head of Digital, BrightPath Media",
rating: 5,
text: "Their innovative mindset and problem-solving skills completely transformed our online platform. I’d recommend them to anyone looking for reliable tech partners.",
image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80",
},
{
id: 4,
name: "Rahul Khanna",
position: "CTO, FinTrak Solutions",
rating: 5,
text: "They understood our technical challenges instantly and provided scalable solutions that helped optimize our entire workflow.",
image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80",
},
{
id: 5,
name: "Emily Johnson",
position: "Product Manager, Zenith Labs",
rating: 5,
text: "I loved how collaborative and responsive the team was throughout the process. Their commitment to quality is unmatched.",
image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
},
];

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = direction === "left" ? -340 : 340;
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const renderRating = (rating) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <Star
          key={i}
          size={16}
          fill={i < rating ? "#FFC107" : "none"}
          color={i < rating ? "#FFC107" : "#E0E0E0"}
          strokeWidth={1.5}
        />
      ));
  };

  return (
    <div className="bg-main px-4 py-6 md:px-8 md:py-12 lg:px-8 lg:py-16">
      <div className="container mx-auto ">
        <div className=" mb-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-body lg:mb-6 mb-2 relative animate-fade-in text-center lg:text-start">
            What Our Clients Say
          </h2>

          <p className="mt-4 text-muted  mx-auto text-lg text-center lg:text-start">
            Trusted by businesses worldwide to deliver exceptional results
          </p>
        </div>

        {/* Navigation Controls */}
        <div className=" hidden md:flex justify-end mb-4 space-x-2">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors duration-200 border border-gray-200"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} className="text-gray-600" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors duration-200 border border-gray-200"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Scrollable Testimonials */}
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto pb-8 pt-2 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="flex-shrink-0 w-full max-w-sm mx-2 first:ml-0 last:mr-0 snap-start"
            >
              <div className="bg-subtle  border rounded-xl overflow-hidden  transition-all duration-300  h-full">
                <div className="p-8">
                  <div className="flex mb-6">
                    {renderRating(testimonial.rating)}
                  </div>

                  <p className="text-muted text-lg mb-6 font-light leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  <div className="flex items-center">
                    <div className="mr-4 flex-shrink-0">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-100"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-body">
                        {testimonial.name}
                      </h3>
                      <p className="text-muted text-sm font-medium">
                        {testimonial.position}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (scrollContainerRef.current) {
                  const cardWidth = scrollContainerRef.current.offsetWidth;
                  scrollContainerRef.current.scrollTo({
                    left: index * cardWidth,
                    behavior: "smooth",
                  });
                }
              }}
              className={`h-2 w-2 rounded-full bg-accent opacity-80 hover:opacity-100 transition-opacity duration-200`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
