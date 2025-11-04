"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";

const socialLinks = [
  {
    platform: "Facebook",
    icon: Facebook,
    href: "https://www.facebook.com/katchintech",
  },
  {
    platform: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/katchintech/",
  },
  {
    platform: "Linkedin",
    icon: Linkedin,
    href: "https://www.linkedin.com/company/katchintech/",
  },
];

const FollowUs = () => {
  return (
    <div className="sidebarSection">
      <h3 className="sidebarTitle">Follow Us</h3>
      <div className="flex gap-4 mt-2">
        {socialLinks.map(({ platform, icon: Icon, href }) => (
          <Link
            key={platform}
            href={href}
            passHref
            target="_blank"
            rel="noopener noreferrer"
            aria-label={platform}
            className="text-gray-600 hover:text-black transition-colors"
          >
            <Icon size={24} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FollowUs;
