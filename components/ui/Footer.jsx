"use client";
import { useState } from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const footerData = {
  companyInfo: {
    name: "PM Software Solutions",
    description:
      "PM Software Solutions approach to Product Engineering is to adopt digital technologies and engineering models to create innovative products faster. We partner with clients to develop successful products and provide solutions for Digital Engineering.",
    socialLinks: [
      {
        platform: "Facebook",
        icon: Facebook,
        // href: "https://www.facebook.com/katchintech",
      },
      // { platform: "Twitter", icon: Twitter, href: "#" },
      {
        platform: "Instagram",
        icon: Instagram,
        // href: "https://www.instagram.com/katchintech/",
      },
      {
        platform: "Linkedin",
        icon: Linkedin,
        // href: "https://www.linkedin.com/company/katchintech/",
      },
    ],
  },
  quickLinks: [
    {
      name: "Web Application Development",
      path: "/web-app-development-services",
    },
    {
      name: "Software Development Services",
      path: "/software-development-services",
    },
    {
      name: "Mobile App Development",
      path: "/mobile-app-development-services",
    },
    { name: "Software Testing", path: "/automated-testing-services" },
    {
      name: "Blockchain Development",
      path: "/blockchain-development-services",
    },
  ],
  companyLinks: [
    { name: "FAQ", path: "/frequently-asked-questions" },
    { name: "About Us", path: "/about-us" },
    { name: "Contact Us", path: "/contact-us" },
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms & Conditions", path: "/terms-conditions" },
  ],
  contactInfo: [
    {
      type: "phone",
      icon: Phone,
      value: [ "INDIA: (+91) 7355589025"],
    },
    { type: "whatsapp", icon: Phone, value: ["WhatsApp: (+1) 7355589025"] },
    { type: "email", icon: Mail, value: ["info@pmsoftwaresolutions.com"] },
    {
      type: "address",
      icon: MapPin,
      value: [
        // "A-4, Sector 19, Nanda Enclave, Dwarka, New Delhi, DELHI, 110075",""
        'Noida Sector 34 - 201301, Uttar Pradesh, India'
      ],
    },
  ],
  footerBottom: {
    copyright: "© 2025 PM Software Soltuions. All rights reserved.",
    bottomLinks: [
      // { name: "Privacy Policy", href: "/privacy-policy" },
      // { name: "Terms & Conditions", href: "/terms-conditions" },
    ],
  },
};

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    console.log("Subscribed with:", email);
    setEmail("");
  };

  return (
    <footer className="bg-subtle text-body px-4 py-6 md:px-8 md:py-12 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <h3 className="font-bold text-2xl mb-4">
            {footerData.companyInfo.name}
          </h3>
          <p className="text-muted mb-6">
            {footerData.companyInfo.description}
          </p>
          <div className="flex space-x-4">
            {footerData.companyInfo.socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.href}
                className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors duration-300"
              >
                <link.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-xl mb-5 border-b border-yellow-400 pb-2">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {footerData.quickLinks.map((item) => (
              <li key={item.name} className="group">
                <div
                  // href={item.path}
                  className="flex items-center text-muted transition-colors duration-300"
                >
                  <ChevronRight
                    size={16}
                    className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"
                  />
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    {item.name}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Company */}
        {/* <div>
          <h4 className="font-semibold text-xl mb-5 border-b border-yellow-400 pb-2">
            Our Company
          </h4>
          <ul className="space-y-3">
            {footerData.companyLinks.map((item) => (
              <li key={item.name} className="group">
                <a
                  href={item.path}
                  className="flex items-center text-muted transition-colors duration-300"
                >
                  <ChevronRight
                    size={16}
                    className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"
                  />
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    {item.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div> */}

        {/* Get in Touch */}
        <div>
          <h4 className="font-semibold text-xl mb-5 border-b border-yellow-400 pb-2">
            Get in Touch
          </h4>
          <ul className="space-y-4">
            {footerData.contactInfo.map((contact) => (
              <li
                key={contact.type}
                className={`flex ${
                  contact.type === "address" || contact.type === "phone"
                    ? "items-start"
                    : "items-center"
                }`}
              >
                <contact.icon size={18} className="mr-3 mt-1 text-accent" />
                <span className="text-muted">
                  {contact.value.map((val, idx) => (
                    <span key={idx}>
                      {val}
                      {idx < contact.value.length - 1 && <br />}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 pt-6 border-t border-yellow-400/30">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted text-sm mb-4 md:mb-0">
            {footerData.footerBottom.copyright}
          </p>
          <div className="flex space-x-8">
            {footerData.footerBottom.bottomLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-muted hover:text-white transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
