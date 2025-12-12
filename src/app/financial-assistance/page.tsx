"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DashboardNav } from "@/components/dashboard-nav";
import { DollarSign, TrendingUp, Shield, CheckCircle2, Percent, CreditCard, PiggyBank, Building } from "lucide-react";
import { useEffect, useState } from "react";

const financingOptions = [
  {
    icon: CreditCard,
    title: "Cash Purchase",
    upfront: "Full System Cost",
    interest: "0%",
    term: "Immediate Ownership",
    pros: ["Best long-term savings", "Highest ROI", "Immediate 100% ownership", "No interest costs"],
    security: "high",
    involvement: "Low - One-time payment",
  },
  {
    icon: Building,
    title: "Solar Loan",
    upfront: "$0-$1,000",
    interest: "2.99-6.99%",
    term: "5-20 years",
    pros: ["Own system immediately", "Fixed monthly payments", "Tax benefits", "Flexible terms"],
    security: "high",
    involvement: "Medium - Monthly payments",
  },
  {
    icon: PiggyBank,
    title: "HELOC/Home Equity",
    upfront: "$0",
    interest: "Prime + 0.5-2%",
    term: "Flexible",
    pros: ["Low interest rates", "Tax-deductible interest", "Flexible repayment", "Leverage home equity"],
    security: "high",
    involvement: "Medium - Secured by home",
  },
  {
    icon: Percent,
    title: "Government Programs",
    upfront: "$0-$5,000",
    interest: "0-3%",
    term: "5-10 years",
    pros: ["Low/no interest", "Grants available", "Special incentives", "Income-qualified options"],
    security: "high",
    involvement: "Medium - Application required",
  },
];

const rebatesIncentives = [
  {
    name: "Canada Greener Homes Grant",
    amount: "Up to $5,000",
    description: "Federal grant for energy-efficient home upgrades including solar installations",
    eligible: "Canadian homeowners with completed energy audit",
  },
  {
    name: "Alberta Municipal Solar Program",
    amount: "Varies by City",
    description: "Calgary offers property tax-based financing for renewable energy systems",
    eligible: "Calgary residential property owners",
  },
  {
    name: "Federal Solar Tax Credit",
    amount: "Up to 30%",
    description: "Federal tax credit for solar energy systems (GST rebate on equipment)",
    eligible: "All Canadian solar installations",
  },
  {
    name: "Net Metering Credits",
    amount: "Ongoing Savings",
    description: "Sell excess energy back to the grid at retail rates",
    eligible: "All grid-connected solar systems",
  },
];

export default function FinancialAssistance() {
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
              <div className="inline-flex items-center justify-center gap-2 px-4 py-2 mb-6 text-sm font-medium bg-green-500/10 text-green-600 rounded-full border border-green-500/20">
                <DollarSign className="h-4 w-4" />
                <span>Flexible Financing Solutions</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-600 via-primary to-blue-600">
                Financial Assistance Options
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Make solar energy affordable with our comprehensive financing options, government rebates, 
                and secure payment plans designed for Calgary homeowners.
              </p>
            </div>
          </div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                Average Solar Investment Breakdown
              </h2>
              <p className="text-center text-muted-foreground mb-12">
                Understanding the true cost and savings of going solar in Calgary
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-background rounded-2xl p-8 shadow-xl border text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-5xl font-bold text-blue-600 mb-2">$15k-$30k</div>
                  <div className="text-sm text-muted-foreground font-medium mb-4">Average System Cost</div>
                  <div className="text-xs text-muted-foreground">5-10kW residential system</div>
                </div>
                
                <div className="bg-background rounded-2xl p-8 shadow-xl border text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-5xl font-bold text-green-600 mb-2">$1,500+</div>
                  <div className="text-sm text-muted-foreground font-medium mb-4">Annual Savings</div>
                  <div className="text-xs text-muted-foreground">Average electricity bill reduction</div>
                </div>
                
                <div className="bg-background rounded-2xl p-8 shadow-xl border text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-5xl font-bold text-purple-600 mb-2">5-7 yrs</div>
                  <div className="text-sm text-muted-foreground font-medium mb-4">Payback Period</div>
                  <div className="text-xs text-muted-foreground">With incentives and savings</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/10 via-blue-500/10 to-green-500/10 rounded-2xl p-8 border">
                <h3 className="text-2xl font-bold mb-6 text-center">25-Year Savings Projection</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-background/80 rounded-lg">
                    <span className="font-semibold">Total Energy Production (25 years)</span>
                    <span className="text-2xl font-bold text-green-600">$60,000 - $75,000</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-background/80 rounded-lg">
                    <span className="font-semibold">System Cost (after incentives)</span>
                    <span className="text-2xl font-bold text-red-600">-$12,000 - $25,000</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-background/80 rounded-lg border-2 border-green-600">
                    <span className="font-bold text-lg">Net Savings</span>
                    <span className="text-3xl font-bold text-green-600">$35,000 - $50,000</span>
                  </div>
                </div>
                <div className="mt-6 h-64 bg-background/60 rounded-lg p-6 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-end justify-around p-6">
                    {[20, 35, 50, 65, 75, 85, 90, 95, 98, 100].map((height, i) => (
                      <div key={i} className="flex flex-col items-center gap-2 flex-1">
                        <div 
                          className="w-full bg-gradient-to-t from-green-600 to-blue-600 rounded-t-lg transition-all duration-1000 hover:opacity-80"
                          style={{ 
                            height: isVisible ? `${height}%` : '0%',
                            transitionDelay: `${i * 100}ms`
                          }}
                        />
                        <div className="text-xs text-muted-foreground">{(i + 1) * 2.5}y</div>
                      </div>
                    ))}
                  </div>
                  <div className="absolute top-4 left-6 text-sm font-semibold text-muted-foreground">
                    Cumulative Savings ($)
                  </div>
                </div>
                <p className="text-center text-sm text-muted-foreground mt-4">
                  * Assumes 5% annual electricity rate increase. Actual savings may vary.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Financing Options
              </h2>
              <p className="text-lg text-muted-foreground">
                Choose the payment plan that works best for your budget and financial goals. All options are secure and designed with your needs in mind.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {financingOptions.map((option, index) => {
                const Icon = option.icon;
                return (
                  <div 
                    key={index} 
                    className={`group bg-card rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <div className="bg-gradient-to-br from-primary/10 to-blue-500/10 p-6 border-b">
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-background rounded-xl shadow-md">
                          <Icon className="h-8 w-8 text-primary" />
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          option.security === 'high' 
                            ? 'bg-green-500/20 text-green-700 border border-green-500/30' 
                            : 'bg-yellow-500/20 text-yellow-700 border border-yellow-500/30'
                        }`}>
                          <Shield className="h-3 w-3 inline mr-1" />
                          {option.security === 'high' ? 'High Security' : 'Secure'}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{option.title}</h3>
                      <p className="text-sm text-muted-foreground">{option.involvement}</p>
                    </div>
                    
                    <div className="p-6 space-y-4">
                      <div className="grid grid-cols-3 gap-4 pb-4 border-b">
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Upfront</div>
                          <div className="font-bold text-sm">{option.upfront}</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Interest</div>
                          <div className="font-bold text-sm text-green-600">{option.interest}</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Term</div>
                          <div className="font-bold text-sm">{option.term}</div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm font-semibold mb-3">Key Benefits:</div>
                        <ul className="space-y-2">
                          {option.pros.map((pro, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                              <span>{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-green-500/5 via-blue-500/5 to-primary/5">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                  Available Rebates & Incentives
                </h2>
                <p className="text-lg text-muted-foreground">
                  Maximize your savings with government programs and utility incentives
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {rebatesIncentives.map((rebate, index) => (
                  <div 
                    key={index} 
                    className={`bg-card rounded-2xl p-8 border shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                    style={{ transitionDelay: `${index * 150 + 500}ms` }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold">{rebate.name}</h3>
                      <div className="px-4 py-2 bg-green-500/20 text-green-700 font-bold rounded-lg text-lg whitespace-nowrap ml-4">
                        {rebate.amount}
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">{rebate.description}</p>
                    <div className="pt-4 border-t">
                      <div className="text-sm font-semibold text-primary mb-1">Eligibility:</div>
                      <div className="text-sm text-muted-foreground">{rebate.eligible}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 bg-card rounded-2xl p-8 md:p-12 border shadow-xl">
                <div className="text-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">
                    How We Help You Access Funding
                  </h3>
                  <p className="text-muted-foreground">
                    OnO Electric handles all the paperwork and applications for you
                  </p>
                </div>
                
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary">1</span>
                    </div>
                    <h4 className="font-semibold mb-2">Free Assessment</h4>
                    <p className="text-sm text-muted-foreground">We evaluate which programs you qualify for</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary">2</span>
                    </div>
                    <h4 className="font-semibold mb-2">Application Support</h4>
                    <p className="text-sm text-muted-foreground">We complete all rebate and financing applications</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary">3</span>
                    </div>
                    <h4 className="font-semibold mb-2">Document Management</h4>
                    <p className="text-sm text-muted-foreground">We handle all required documentation and follow-ups</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary">4</span>
                    </div>
                    <h4 className="font-semibold mb-2">Fund Disbursement</h4>
                    <p className="text-sm text-muted-foreground">Funds are applied directly to reduce your final cost</p>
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
                Get Your Custom Financial Plan
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                We'll create a personalized financing package that maximizes your savings and fits your budget.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/#contact" 
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Request Financial Consultation
                </a>
                <a 
                  href="/learn-more" 
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-all duration-300"
                >
                  Learn More About Solar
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
