"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sun } from "lucide-react";
import { useState, useEffect } from "react";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6 text-center lg:text-left">
            <div className={`inline-flex items-center justify-center lg:justify-start gap-2 text-sm font-medium text-primary transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
              <Sun className="h-4 w-4 animate-spin" style={{ animationDuration: '8s' }} />
              <span>Calgary's Premier Solar Experts</span>
            </div>
            <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
              Power Your Home with <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-600 to-primary animate-gradient">Alberta Sunshine</span>
            </h1>
            <p className={`text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
              Expert solar consultation and installation services for Calgary homes. 
              Take control of your energy bills and contribute to a greener future.
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '600ms' }}>
              <Button size="lg" asChild className="gap-2 hover:scale-105 transition-transform duration-300">
                <Link href="#contact">
                  Start Your Solar Journey <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="hover:scale-105 transition-transform duration-300">
                <Link href="#incentives">View Alberta Incentives</Link>
              </Button>
            </div>
          </div>
          <div className={`relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`} style={{ transitionDelay: '400ms' }}>
             {/* Using a solar panel image from Unsplash */}
             <img 
               src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop" 
               alt="Solar panels on a roof" 
               className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
             />
             <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-secondary/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/4 animate-pulse" />
      <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-primary/5 blur-3xl rounded-full -translate-x-1/2 translate-y-1/4 animate-pulse" style={{ animationDelay: '1s' }} />
    </section>
  );
}