"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "work", label: "Work" },
  { id: "reach", label: "Reach AI" },
];

export default function RightNav() {
  const [activeSection, setActiveSection] = useState("home");

  // Intersection Observer to highlight active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" } // Trigger when element hits middle of screen
    );

    NAV_LINKS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <div className="max-w-[1400px] mx-auto h-full relative">
        <motion.nav 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute -right-8 lg:-right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-end gap-8 pointer-events-auto "
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleClick(e, link.id)}
                className={`relative text-[13px] transition-colors duration-300 ${
                  isActive ? "text-[#ededed]" : "text-[#737373] hover:text-[#a3a3a3]"
                } group`}
              >
                <span className="relative z-10">{link.label}</span>
                {/* Minimalist underline hover effect */}
                <span 
                  className={`absolute left-0 -bottom-1 h-px bg-[#ededed] transition-all duration-300 ease-out origin-left ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            );
          })}
        </motion.nav>
      </div>
    </div>
  );
}
