"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DashboardNav } from "@/components/dashboard-nav";
import { Wrench, CheckCircle, Clock } from "lucide-react";
import { useEffect, useState } from "react";

const timeline = [
  {
    phase: "Initial Consultation",
    duration: "1-2 Days",
    icon: "📞",
    steps: [
      "Free phone or video consultation to discuss your energy goals",
      "Review your recent utility bills and energy usage patterns",
      "Preliminary roof assessment using satellite imagery",
      "Provide ballpark cost estimate and financing options overview"
    ],
    color: "from-blue-600 to-blue-400"
  },
  {
    phase: "Site Assessment",
    duration: "3-5 Days",
    icon: "🏠",
    steps: [
      "In-person site visit by certified solar consultant",
      "Detailed roof inspection and structural evaluation",
      "Shading analysis and sun exposure measurements",
      "Electrical panel assessment for system compatibility",
      "Take measurements and photos for system design"
    ],
    color: "from-green-600 to-green-400"
  },
  {
    phase: "Custom System Design",
    duration: "5-7 Days",
    icon: "📐",
    steps: [
      "Create optimized solar array layout for your roof",
      "Calculate precise energy production estimates",
      "Select appropriate panels, inverters, and equipment",
      "Design electrical wiring and connection schematics",
      "Generate 3D renderings and production simulations",
      "Provide detailed proposal with ROI analysis"
    ],
    color: "from-purple-600 to-purple-400"
  },
  {
    phase: "Contract & Financing",
    duration: "1-3 Days",
    icon: "✍️",
    steps: [
      "Review and sign installation agreement",
      "Finalize financing or payment arrangements",
      "Complete rebate and incentive pre-applications",
      "Schedule tentative installation date",
      "Answer any remaining questions"
    ],
    color: "from-yellow-600 to-yellow-400"
  },
  {
    phase: "Permits & Approvals",
    duration: "3-6 Weeks",
    icon: "📋",
    steps: [
      "Submit permit applications to City of Calgary",
      "Coordinate with utility company for interconnection approval",
      "Complete net metering application",
      "Handle all building department requirements",
      "Secure all necessary approvals before installation",
      "Order equipment and schedule delivery"
    ],
    color: "from-orange-600 to-orange-400"
  },
  {
    phase: "Installation",
    duration: "1-3 Days",
    icon: "🔧",
    steps: [
      "Delivery of solar panels and equipment to your property",
      "Install mounting hardware and racking system",
      "Mount solar panels and secure all connections",
      "Install inverter(s) and electrical components",
      "Run conduit and complete all wiring",
      "Connect system to your electrical panel",
      "Install monitoring equipment"
    ],
    color: "from-red-600 to-red-400"
  },
  {
    phase: "Inspection & Activation",
    duration: "1-2 Weeks",
    icon: "✅",
    steps: [
      "Schedule and pass city electrical inspection",
      "Coordinate utility company final inspection",
      "Receive Permission to Operate (PTO) from utility",
      "Activate your solar system",
      "Set up monitoring app on your devices",
      "Provide system operation training",
      "Hand over all warranties and documentation"
    ],
    color: "from-green-600 to-green-400"
  },
  {
    phase: "Ongoing Support",
    duration: "25+ Years",
    icon: "🎉",
    steps: [
      "24/7 system monitoring and performance tracking",
      "Annual system health check-ups available",
      "Warranty service and support",
      "Production reports and energy savings updates",
      "Answer questions anytime via phone or email",
      "Coordinate any maintenance or repairs if needed"
    ],
    color: "from-primary to-blue-600"
  }
];

export default function InstallationProcess() {
  const [isVisible, setIsVisible] = useState(false);
  const [activePhase, setActivePhase] = useState(0);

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
              <div className="inline-flex items-center justify-center gap-2 px-4 py-2 mb-6 text-sm font-medium bg-orange-500/10 text-orange-600 rounded-full border border-orange-500/20">
                <Wrench className="h-4 w-4" />
                <span>Step-by-Step Guide</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-primary to-blue-600">
                Installation Process
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                From first contact to flipping the switch, here's exactly what to expect when going solar with OnO Electric.
              </p>
            </div>
          </div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-background rounded-2xl p-6 shadow-lg border text-center hover:scale-105 transition-transform duration-300">
                  <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold mb-2">8-12 Weeks</div>
                  <div className="text-sm text-muted-foreground">Total Timeline</div>
                </div>
                
                <div className="bg-background rounded-2xl p-6 shadow-lg border text-center hover:scale-105 transition-transform duration-300">
                  <Wrench className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <div className="text-3xl font-bold mb-2">1-3 Days</div>
                  <div className="text-sm text-muted-foreground">Physical Install</div>
                </div>
                
                <div className="bg-background rounded-2xl p-6 shadow-lg border text-center hover:scale-105 transition-transform duration-300">
                  <CheckCircle className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <div className="text-3xl font-bold mb-2">0 Hassle</div>
                  <div className="text-sm text-muted-foreground">We Handle Everything</div>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-8 border shadow-lg">
                <h3 className="text-2xl font-bold mb-4 text-center">What Makes OnO Electric Different?</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">White-glove service from start to finish</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">We handle ALL permits and paperwork</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">Certified Master Electricians on every job</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">Clear communication every step of the way</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">Transparent pricing with no hidden fees</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">Comprehensive warranties on all work</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Your Solar Journey Timeline
              </h2>

              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 via-green-600 to-primary hidden md:block" />

                {timeline.map((phase, index) => (
                  <div 
                    key={index}
                    className={`relative mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                    onMouseEnter={() => setActivePhase(index)}
                  >
                    <div className="md:pl-24">
                      <div className={`absolute left-0 top-0 w-16 h-16 rounded-full bg-gradient-to-br ${phase.color} flex items-center justify-center text-3xl shadow-lg hidden md:flex border-4 border-background ${activePhase === index ? 'scale-125' : 'scale-100'} transition-transform duration-300`}>
                        {phase.icon}
                      </div>

                      <div className={`bg-card rounded-2xl p-8 border-2 shadow-lg hover:shadow-2xl transition-all duration-300 ${activePhase === index ? 'border-primary scale-105' : 'border-transparent'}`}>
                        <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <span className="md:hidden text-3xl">{phase.icon}</span>
                              <h3 className="text-2xl font-bold">Phase {index + 1}: {phase.phase}</h3>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span className="text-sm font-medium">{phase.duration}</span>
                            </div>
                          </div>
                          <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${phase.color} text-white font-semibold text-sm`}>
                            Step {index + 1} of {timeline.length}
                          </div>
                        </div>

                        <ul className="space-y-3">
                          {phase.steps.map((step, stepIndex) => (
                            <li key={stepIndex} className="flex items-start gap-3">
                              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                              <span className="text-muted-foreground">{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-primary/5 via-orange-500/5 to-blue-500/5">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="max-w-4xl mx-auto">
              <div className="bg-card rounded-2xl p-8 md:p-12 border shadow-xl">
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                  What Our Customers Say
                </h3>
                <div className="space-y-6">
                  <div className="p-6 bg-muted/50 rounded-xl">
                    <p className="text-muted-foreground italic mb-4">
                      "OnO Electric made the entire process seamless. They handled all the permits, rebate applications, and coordinated with the city. Installation was completed in 2 days and the system has been producing exactly as promised!"
                    </p>
                    <p className="font-semibold text-sm">— Michael T., Calgary SW</p>
                  </div>
                  
                  <div className="p-6 bg-muted/50 rounded-xl">
                    <p className="text-muted-foreground italic mb-4">
                      "From consultation to activation, the OnO team was professional, communicative, and incredibly knowledgeable. They answered every question and made sure we understood each phase. Couldn't be happier with our solar system!"
                    </p>
                    <p className="font-semibold text-sm">— Sarah & James K., Airdrie</p>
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
                Ready to Start Your Solar Journey?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's begin with a free consultation. We'll walk you through every step and answer all your questions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/#contact" 
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Get Free Consultation
                </a>
                <a 
                  href="/faq" 
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-all duration-300"
                >
                  View FAQ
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
