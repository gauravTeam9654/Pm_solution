"use client";
import React from "react";
import {
  Users,
  Scale,
  Award,
  Target,
  Code,
  Lightbulb,
  Shield,
  Zap,
  Clock,
  Globe,
} from "lucide-react";
import EnquirySection from "@/components/ui/EnquirySection";
import PinterestStyleGallery from "@/components/ui/PinterestStyleGallery";

const page = () => {
  const values = [
    {
      icon: <Users className="w-16 h-16 text-yellow-500" />,
      title: "Respect",
      description:
        "Set trends for your peers and the industry in general to follow.",
    },
    {
      icon: <Scale className="w-16 h-16 text-yellow-500" />,
      title: "Exceptional Value",
      description:
        "Understand and exceed customer's expectations all the time.",
    },
    {
      icon: <Award className="w-16 h-16 text-yellow-500" />,
      title: "Authenticity",
      description:
        "Be sincere, honest, and open in dealings to ensure trustworthiness.",
    },
    {
      icon: <Target className="w-16 h-16 text-yellow-500" />,
      title: "Leadership",
      description:
        "Lead by example, drive innovation, and create positive change across teams.",
    },
  ];

  const expertise = [
    {
      icon: <Code className="w-12 h-12 text-blue-600" />,
      title: "Custom Software Development",
      description:
        "Full-stack web applications, mobile apps, and enterprise solutions built with modern technologies like React, Node.js, Python, and cloud platforms.",
    },
    {
      icon: <Globe className="w-12 h-12 text-green-600" />,
      title: "Digital Transformation",
      description:
        "Modernize legacy systems, implement cloud solutions, and optimize business processes for enhanced efficiency and scalability.",
    },
    {
      icon: <Shield className="w-12 h-12 text-purple-600" />,
      title: "Cybersecurity Solutions",
      description:
        "Comprehensive security audits, implementation of robust security frameworks, and ongoing monitoring to protect your digital assets.",
    },
    {
      icon: <Zap className="w-12 h-12 text-orange-600" />,
      title: "AI & Machine Learning",
      description:
        "Intelligent automation, predictive analytics, and AI-powered solutions to drive data-driven decision making and business growth.",
    },
  ];

  const stats = [
    { number: "100+", label: "Projects Delivered" },
    { number: "50+", label: "Happy Clients" },
    { number: "6+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" },
  ];

  const team = [
    {
      name: "Rohan Sethi",
      role: "CEO & Co-Founder",
      bio: "Rohan is the CEO & Co-Founder of KatchinTech, where he drives innovation in custom software development. With a background as a Technology Architect, he combines technical expertise with strategic leadership to position KatchinTech as a trusted partner for scalable, future-ready software solutions.",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749200448/rohan_ziryve.webp",
    },
    {
      name: "Manish Rai",
      role: "Co-Founder",
      bio: "Software developer with blockchain expertise and a strong focus on problem-solving, innovation, and team collaboration. Experienced in leading projects and delivering scalable solutions across Ethereum, Bitcoin, Tron, and Hyperledger Fabric.",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749200450/manish_hdsx2h.webp",
    },
    {
      name: "Hunny",
      role: "Application Developer",
      bio: "Developer with experience in backend development, React Native, Android, and iOS. Proficient in creating cross-platform applications and integrating smart contracts.",
      image:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749200449/hunny_tfyvh0.webp",
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-slate-900 py-20 pt-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="lg:w-1/2 space-y-6">
            <h1 className="text-6xl font-bold text-yellow-500">About Us</h1>
            <h2 className="text-2xl font-semibold text-white">
              Transforming Ideas into Digital Reality
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              At Katchin Tech, we are a dynamic team of 50+ experts in UI/UX
              design, graphic arts, web and mobile app development, blockchain,
              digital marketing, and cloud consulting. Since 2016, we’ve
              empowered businesses—from startups to corporate giants—by
              delivering innovative websites, applications, and marketing
              solutions that drive revenue and growth.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Our approach is rooted in understanding your business goals,
              market dynamics, and competitors. We craft tailored solutions,
              including native and hybrid mobile apps, web applications, and
              digital marketing strategies, to help you stay ahead in a
              competitive digital landscape. With over 200 successful projects
              across industries like healthcare, fintech, and e-commerce, we are
              your trusted partner for digital transformation.
            </p>
          </div>

          {/* Image */}
          <div className="lg:w-1/2">
            <img
              src="https://img.freepik.com/free-photo/group-people-working-out-business-plan-office_1303-15861.jpg?ga=GA1.1.1644402322.1744961291&semt=ais_items_boosted&w=740"
              alt="Katchintech software development team collaborating on projects"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-yellow-500 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise Section */}
      {/* <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We specialize in cutting-edge technologies and methodologies to
              deliver exceptional software solutions that drive business growth
              and innovation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {expertise.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Core Values Section */}
      <section className="">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://img.freepik.com/free-photo/business-people-rush-hour-walking-commuting-city-concept_53876-120488.jpg?ga=GA1.1.1644402322.1744961291&semt=ais_items_boosted&w=740"
              alt="about-us"
              //   className="rounded-xl"
            />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Our Core Values
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                At Katchintech, we embrace a well-established set of cultural
                and professional values which represent our highest aspirations
                for how we engage as colleagues, fellows, alumni, partners, and
                board members.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid sm:grid-cols-2 gap-6 ">
              {values.map((value, index) => (
                <div key={index} className="p-6 border-b border-gray-300">
                  <div className="mb-4">{value.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced leadership team brings decades of combined
              expertise in technology, business strategy, and innovation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className=" overflow-hidden border ">
                <img
                  src={member.image}
                  alt={`${member.name} - ${member.role} at Katchintech`}
                  className="w-full h-80 object-contain grayscale hover:grayscale-0"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-yellow-600 font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Moments & Celebrations
          </h2>
          <p className="text-gray-600 text-lg mb-10">
            A glimpse into the fun, joy, and special milestones we’ve celebrated
            together at Katchintech.
          </p>
        </div>

        <PinterestStyleGallery />
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Why Choose Katchintech?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We combine technical excellence with business acumen to deliver
              solutions that not only work flawlessly but also drive measurable
              results.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center">
              <Clock className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-4">
                On-Time Delivery
              </h3>
              <p className="text-gray-300">
                We understand the importance of deadlines and consistently
                deliver projects on time without compromising quality.
              </p>
            </div>

            <div className="text-center">
              <Lightbulb className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-4">
                Innovative Solutions
              </h3>
              <p className="text-gray-300">
                We leverage the latest technologies and methodologies to create
                innovative solutions that give you a competitive edge.
              </p>
            </div>

            <div className="text-center">
              <Users className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-4">
                Dedicated Support
              </h3>
              <p className="text-gray-300">
                Our commitment doesn't end at deployment. We provide ongoing
                support and maintenance to ensure your solution performs
                optimally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Journey Section */}
      {/* <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From a small startup to a leading software development company,
              here's how we've grown and evolved over the years.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-yellow-500 h-full"></div>

            <div className="space-y-12">
              <div className="flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      2019 - The Beginning
                    </h3>
                    <p className="text-gray-600">
                      Katchintech was founded with a vision to democratize
                      technology and make advanced software solutions accessible
                      to businesses of all sizes.
                    </p>
                  </div>
                </div>
                <div className="w-4 h-4 bg-yellow-500 rounded-full z-10 relative"></div>
                <div className="w-1/2 pl-8"></div>
              </div>

              <div className="flex items-center">
                <div className="w-1/2 pr-8"></div>
                <div className="w-4 h-4 bg-yellow-500 rounded-full z-10 relative"></div>
                <div className="w-1/2 pl-8">
                  <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      2020 - First 50 Projects
                    </h3>
                    <p className="text-gray-600">
                      Successfully delivered our first 50 projects, establishing
                      strong relationships with clients across various
                      industries and building our reputation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      2022 - AI Integration
                    </h3>
                    <p className="text-gray-600">
                      Expanded our services to include AI and machine learning
                      solutions, helping clients leverage data-driven insights
                      for competitive advantage.
                    </p>
                  </div>
                </div>
                <div className="w-4 h-4 bg-yellow-500 rounded-full z-10 relative"></div>
                <div className="w-1/2 pl-8"></div>
              </div>

              <div className="flex items-center">
                <div className="w-1/2 pr-8"></div>
                <div className="w-4 h-4 bg-yellow-500 rounded-full z-10 relative"></div>
                <div className="w-1/2 pl-8">
                  <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      2024 - 150+ Projects Milestone
                    </h3>
                    <p className="text-gray-600">
                      Reached the milestone of 150+ successful projects with a
                      growing team of 25+ professionals and established
                      partnerships across multiple countries.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <EnquirySection />
    </div>
  );
};

export default page;
