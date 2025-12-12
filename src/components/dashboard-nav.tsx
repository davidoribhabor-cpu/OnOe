"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Sun, DollarSign, HelpCircle, Wrench } from "lucide-react";

const sections = [
  { id: "learn-more", label: "More about Solar", icon: Sun, href: "/learn-more" },
  { id: "financial-assistance", label: "Financial Assistance", icon: DollarSign, href: "/financial-assistance" },
  { id: "faq", label: "FAQ", icon: HelpCircle, href: "/faq" },
  { id: "installation-process", label: "Installation Process", icon: Wrench, href: "/installation-process" },
];

export function DashboardNav() {
  const [activeSection, setActiveSection] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed left-1/2 -translate-x-1/2 bottom-8 z-40 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      }`}
    >
      <div className="bg-background/95 backdrop-blur-lg border border-border rounded-full shadow-2xl px-3 py-2">
        <nav className="flex items-center gap-1">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.id}
                href={section.href}
                className={`group relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:bg-primary/10 ${
                  activeSection === section.id ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                }`}
                onMouseEnter={() => setActiveSection(section.id)}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden lg:inline">{section.label}</span>
                
                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-foreground text-background text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none lg:hidden">
                  {section.label}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-foreground"></div>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
      
      <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full -z-10 animate-pulse" />
    </div>
  );
}
