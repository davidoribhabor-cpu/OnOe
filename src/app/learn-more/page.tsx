"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DashboardNav } from "@/components/dashboard-nav";
import { Sun, Zap, TrendingDown, Leaf, Shield, Clock, Battery, Home } from "lucide-react";
import { useEffect, useState } from "react";

const benefits = [
  {
    icon: TrendingDown,
    title: "Reduce Energy Bills",
    description: "Save 50-90% on your monthly electricity costs. With Alberta's rising energy prices, solar provides long-term financial protection and predictable energy costs.",
  },
  {
    icon: Leaf,
    title: "Environmental Impact",
    description: "A typical residential solar system offsets 3-4 tons of CO2 annually—equivalent to planting 100 trees every year.",
  },
  {
    icon: Home,
    title: "Increase Property Value",
    description: "Homes with solar panels sell 20% faster and for 4.1% more on average. Solar is a wise investment that pays dividends when you sell.",
  },
  {
    icon: Shield,
    title: "Energy Independence",
    description: "Protect yourself from utility rate hikes and power outages. Generate your own clean energy and take control of your power supply.",
  },
  {
    icon: Zap,
    title: "Net Metering Benefits",
    description: "Excess energy you generate gets credited to your account, effectively spinning your meter backwards during peak production times.",
  },
  {
    icon: Battery,
    title: "Battery Storage Ready",
    description: "Future-proof your system with battery storage capability. Store excess solar energy for use during evenings or power outages.",
  },
];

const stats = [
  { value: "25+", label: "Years Panel Lifespan", color: "text-blue-600" },
  { value: "300+", label: "Sunny Days in Calgary", color: "text-yellow-600" },
  { value: "50-90%", label: "Bill Reduction", color: "text-green-600" },
  { value: "5-7", label: "Year Payback Period", color: "text-purple-600" },
];

export default function LearnMore() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <section className="pt-24 pb-12 md:pt-32 md:pb-16 relative overflow-hidden">
          <div className="container px-4 md:px-6 mx-auto relative z-10">
            <div className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center justify-center gap-2 px-4 py-2 mb-6 text-sm font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
                <Sun className="h-4 w-4 animate-spin" style={{ animationDuration: '8s' }} />
                <span>Comprehensive Solar Guide</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-600 to-primary">
                Why Solar Energy?
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Discover how solar power can transform your energy costs, protect the environment, 
                and provide energy independence for decades to come.
              </p>
            </div>
          </div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className={`text-center p-6 bg-background rounded-2xl shadow-lg border hover:shadow-2xl transition-all duration-500 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                The Benefits of Going Solar
              </h2>
              <p className="text-lg text-muted-foreground">
                Solar energy isn't just good for the planet—it's great for your wallet, your home, and your future.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div 
                    key={index} 
                    className={`group p-8 bg-card rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transitionDelay: `${index * 100 + 200}ms` }}
                  >
                    <div className="mb-6 p-4 bg-primary/10 rounded-xl w-fit group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-primary/5 via-blue-500/5 to-yellow-500/5">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
                How Solar Works in Calgary
              </h2>
              
              <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <div>
                  <img 
                    src="https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?q=80&w=2073&auto=format&fit=crop"
                    alt="Solar panel close-up"
                    className="rounded-2xl shadow-2xl"
                  />
                </div>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                      1
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Sunlight Hits Panels</h3>
                      <p className="text-muted-foreground">
                        Solar panels contain photovoltaic (PV) cells that capture sunlight and convert it into direct current (DC) electricity.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                      2
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Inverter Converts Power</h3>
                      <p className="text-muted-foreground">
                        The DC electricity flows to an inverter, which converts it into alternating current (AC) electricity that powers your home.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                      3
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Power Your Home</h3>
                      <p className="text-muted-foreground">
                        Clean solar energy powers your lights, appliances, and devices. Excess energy flows back to the grid for credits.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                      4
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Net Metering Credits</h3>
                      <p className="text-muted-foreground">
                        When you produce more than you use, excess power goes to the grid and you receive credits on your utility bill.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-8 md:p-12 border shadow-xl">
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                  Calgary's Solar Advantage
                </h3>
                <div className="grid md:grid-cols-2 gap-6 text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">2,300+ Hours of Sunshine</p>
                      <p className="text-sm">Calgary receives more annual sunshine than most Canadian cities, making it ideal for solar energy.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Zap className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">High Electricity Rates</p>
                      <p className="text-sm">Alberta's deregulated market means rates can fluctuate—solar provides stability and savings.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">Cold Weather Performance</p>
                      <p className="text-sm">Solar panels actually work more efficiently in cold temperatures—Calgary's climate is perfect.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Battery className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground mb-1">Future-Proof Technology</p>
                      <p className="text-sm">Modern solar systems can integrate with battery storage and smart home technology.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Ready to Make the Switch?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join thousands of Calgary homeowners who are saving money and reducing their carbon footprint with solar energy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/#contact" 
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Get Free Quote
                </a>
                <a 
                  href="/financial-assistance" 
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-all duration-300"
                >
                  View Financing Options
                </a>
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
