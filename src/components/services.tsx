"use client";

import { Wrench, ClipboardCheck, Zap, LineChart } from "lucide-react";
import { useState, useEffect } from "react";

const services = [
  {
    icon: <ClipboardCheck className="h-10 w-10 text-primary" />,
    title: "Free Consultation",
    description: "We assess your home's solar potential, analyze your energy bills, and provide a detailed savings projection.",
  },
  {
    icon: <Wrench className="h-10 w-10 text-primary" />,
    title: "Expert Installation",
    description: "Our certified electricians ensure your system is installed safely, efficiently, and up to Calgary code requirements.",
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: "System Activation",
    description: "We handle all the permitting, inspections, and grid connection paperwork to get you powered up fast.",
  },
  {
    icon: <LineChart className="h-10 w-10 text-primary" />,
    title: "Monitoring & Support",
    description: "Track your production with smart monitoring apps. We provide ongoing support to ensure peak performance.",
  },
];

export function Services() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('services');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground text-lg">
            End-to-end solar solutions for Calgary homeowners. We make the transition to renewable energy simple.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`flex flex-col items-center text-center p-4 hover:bg-muted/50 rounded-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150 + 200}ms` }}
            >
              <div className="mb-4 p-3 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors duration-300 hover:scale-110 hover:rotate-6 transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}