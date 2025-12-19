"use client";

import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Incentives } from "@/components/incentives";
import { Services } from "@/components/services";
import { About } from "@/components/about";
import { Footer } from "@/components/footer";
import { DashboardNav } from "@/components/dashboard-nav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import emailjs from "@emailjs/browser";
import React from "react";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ElectricianService",
    name: "OnO Electric",
    image: "https://onoelectric.com/og-image.jpg",
    "@id": "https://onoelectric.com",
    url: "https://onoelectric.com",
    telephone: "+15872843076",
    email: "ono.elect@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "",
      addressLocality: "Calgary",
      addressRegion: "AB",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 51.0447,
      longitude: -114.0719,
    },
    priceRange: "$$",
    description:
      "Calgary's trusted solar panel installation experts. Certified Master Electricians offering solar energy systems, EV charging stations, and electrical services.",
    areaServed: {
      "@type": "City",
      name: "Calgary",
    },
    serviceType: [
      "Solar Panel Installation",
      "EV Charging Station Installation",
      "Electrical Services",
      "Renewable Energy Solutions",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Solar and Electrical Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Solar Panel Installation",
            description:
              "Professional solar panel installation for residential and commercial properties",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "EV Charging Station Installation",
            description: "Level 2 EV charging station installation for homes and businesses",
          },
        },
      ],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
  };

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_c3fpkih", // Service ID
        "f3txu4z", // Template ID
        e.currentTarget,
        "KOMhVH9qtsn2ZPvj3" // Public Key
      )
      .then(() => {
        alert("Quote request sent successfully!");
        e.currentTarget.reset();
      })
      .catch(() => {
        alert("Failed to send request. Please try again.");
      });
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Incentives />
        <About />

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-background">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Info Section */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Switch to Solar?</h2>
                <p className="text-muted-foreground text-lg mb-8">
                  Get a free, no-obligation quote for your home. We'll assess your roof, analyze your
                  energy needs, and show you exactly how much you can save.
                </p>
                <p className="text-primary font-semibold">
                  Email us at{" "}
                  <a href="mailto:ono.elect@gmail.com" className="underline">
                    ono.elect@gmail.com
                  </a>{" "}
                  or call{" "}
                  <a href="tel:5872843076" className="underline">
                    587-284-3076
                  </a>
                  .
                </p>
                <div className="p-6 bg-primary/5 rounded-xl border border-primary/10">
                  <h3 className="font-semibold text-xl mb-2">Why Choose OnO Electric?</h3>
                  <ul className="space-y-3 mt-4">
                    <li className="flex gap-2 text-sm">
                      <span className="text-primary font-bold">✓</span> Locally owned and operated in Calgary
                    </li>
                    <li className="flex gap-2 text-sm">
                      <span className="text-primary font-bold">✓</span> Certified Master Electricians
                    </li>
                    <li className="flex gap-2 text-sm">
                      <span className="text-primary font-bold">✓</span> Comprehensive warranty protection
                    </li>
                    <li className="flex gap-2 text-sm">
                      <span className="text-primary font-bold">✓</span> Assistance with all rebate applications
                    </li>
                  </ul>
                </div>
              </div>

              {/* Form Section */}
              <div className="bg-card p-8 rounded-xl shadow-lg border">
                <form className="space-y-6" onSubmit={sendEmail}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="first-name" className="text-sm font-medium">
                        First Name
                      </label>
                      <Input id="first-name" name="first_name" placeholder="John" required />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="last-name" className="text-sm font-medium">
                        Last Name
                      </label>
                      <Input id="last-name" name="last_name" placeholder="Doe" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email
                    </label>
                    <Input id="email" name="email" type="email" placeholder="john@example.com" required />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="address" className="text-sm font-medium">
                      Property Address
                    </label>
                    <Input id="address" name="address" placeholder="123 Solar St SW, Calgary" required />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Message (Optional)
                    </label>
                    <Textarea id="message" name="message" placeholder="Tell us about your energy goals..." />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Request Free Quote
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <DashboardNav />
    </div>
  );
}
