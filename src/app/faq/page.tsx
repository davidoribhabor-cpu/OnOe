"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DashboardNav } from "@/components/dashboard-nav";
import { HelpCircle, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

const faqs = [
  {
    category: "Getting Started",
    questions: [
      {
        q: "How do I know if my home is suitable for solar?",
        a: "Most Calgary homes are excellent candidates for solar. Key factors include: south, west, or east-facing roof space, minimal shading from trees or buildings, and a roof in good condition. We provide free assessments to evaluate your specific property and give you accurate production estimates."
      },
      {
        q: "How much will solar panels cost for my home?",
        a: "Residential solar systems in Calgary typically range from $15,000-$30,000 before incentives. The final cost depends on your energy usage, roof size, and system specifications. After federal and provincial rebates (up to $5,000+), many homeowners see significant cost reductions. We offer free quotes with detailed breakdowns."
      },
      {
        q: "How long does installation take?",
        a: "From contract signing to activation, the process typically takes 8-12 weeks. The physical installation is completed in 1-3 days, but we need time for permits, inspections, and utility grid connection approvals. We handle all paperwork and coordination with the City of Calgary and your utility provider."
      }
    ]
  },
  {
    category: "Financial & Savings",
    questions: [
      {
        q: "How much money will I actually save?",
        a: "Calgary homeowners typically save $1,200-$2,500 annually on electricity bills, depending on system size and energy usage. Over 25 years, total savings range from $35,000-$50,000. With Alberta's rising electricity rates, solar provides both immediate savings and long-term protection from rate increases."
      },
      {
        q: "What financing options are available?",
        a: "We offer multiple financing solutions: cash purchase (best ROI), solar loans (2.99-6.99% APR), HELOC options, and government-backed programs. Many customers finance with $0 down and monthly payments lower than their current electricity bills. We help you choose the best option for your situation."
      },
      {
        q: "What rebates and incentives can I get?",
        a: "Canadian homeowners can access: Canada Greener Homes Grant (up to $5,000), Alberta Municipal Solar Programs, GST rebates on equipment (~5-7% savings), and net metering credits. We handle all rebate applications and paperwork to maximize your savings."
      },
      {
        q: "What is the payback period for solar panels?",
        a: "Most Calgary systems pay for themselves in 5-7 years with current incentives and electricity rates. After payback, you enjoy 18-20 years of nearly free electricity. Solar panels typically last 25-30+ years with minimal performance degradation."
      }
    ]
  },
  {
    category: "System Performance",
    questions: [
      {
        q: "Does solar work in Calgary winters?",
        a: "Absolutely! Solar panels actually perform more efficiently in cold temperatures. While shorter daylight hours reduce winter production, Calgary's 300+ sunny days per year and high solar irradiance make it one of Canada's best cities for solar. Snow typically slides off angled panels or melts quickly due to panel heat."
      },
      {
        q: "What happens during cloudy days or at night?",
        a: "Your system produces less energy on cloudy days but still generates power from ambient light. At night, you draw electricity from the grid as normal. Net metering credits your account for excess daytime production, effectively using the grid as a battery. Optional battery storage can provide backup power."
      },
      {
        q: "How much electricity will my system produce?",
        a: "A typical 6-8kW residential system in Calgary produces 7,500-10,000 kWh annually—enough to offset 80-100% of an average home's electricity usage. We use satellite imagery, shading analysis, and 30-year weather data to provide accurate production estimates for your specific property."
      },
      {
        q: "Do I need battery storage?",
        a: "Battery storage is optional. With net metering, the grid acts as your battery. However, batteries provide backup power during outages and maximize solar self-consumption. Battery costs are decreasing, and we can design systems that are battery-ready for future upgrades."
      }
    ]
  },
  {
    category: "Installation & Maintenance",
    questions: [
      {
        q: "Will solar panels damage my roof?",
        a: "No. Professional installation actually protects the covered roof sections from weather. We use industry-standard mounting systems with waterproof flashing and sealing. If your roof needs repair, we recommend addressing it before installation. Our systems include comprehensive warranties covering both workmanship and potential roof penetration issues."
      },
      {
        q: "What maintenance do solar panels require?",
        a: "Minimal. Calgary's rain and snow naturally clean panels. We recommend visual inspections annually and professional cleaning every 2-3 years if needed (typically $150-$300). Modern systems include monitoring to alert you of any performance issues. No moving parts means virtually no maintenance."
      },
      {
        q: "What warranty coverage do I get?",
        a: "Comprehensive coverage: Solar panels (25-30 year performance warranty), inverters (10-25 years), workmanship (5-10 years), and roof penetration (10 years). Equipment warranties are backed by manufacturers; we coordinate any warranty claims and service needs."
      },
      {
        q: "Can I install panels myself to save money?",
        a: "We strongly advise against DIY solar. In Alberta, electrical work must be performed by licensed electricians for safety and legal compliance. DIY installations void warranties, may not qualify for rebates, could create insurance issues, and often fail inspections. Professional installation ensures safety, performance, and peace of mind."
      }
    ]
  },
  {
    category: "Technical & Grid Connection",
    questions: [
      {
        q: "How does net metering work in Alberta?",
        a: "Net metering allows you to receive credits for excess solar energy sent to the grid. Your meter tracks both consumption and production. Credits offset future usage at retail rates. In Calgary, unused credits roll over month-to-month and are paid out annually (typically at lower rates). We handle all net metering applications."
      },
      {
        q: "Will I still have an electricity bill?",
        a: "Yes, but much smaller. You'll still pay grid connection fees ($15-$30/month) and any electricity you consume beyond what your system produces. Many customers see 70-90% bill reductions. Some months your credit may exceed usage, resulting in a $0 electricity charge (minus fixed connection fees)."
      },
      {
        q: "What happens if I sell my house?",
        a: "Solar panels increase home value by an average of 4.1% and help homes sell 20% faster. The system transfers to the new owner (simpler with cash purchases) or the buyer can assume financing. Solar is a selling point—most buyers value lower energy costs and environmental benefits."
      },
      {
        q: "Can I expand my system later?",
        a: "Yes, if your roof has space and electrical panel capacity. We design systems with expansion in mind. Adding panels later is straightforward, though you may need another permit and inspection. Many customers start with a partial system and expand as budget allows or energy needs increase."
      }
    ]
  },
  {
    category: "OnO Electric Specific",
    questions: [
      {
        q: "Why choose OnO Electric over other companies?",
        a: "We're locally owned Calgary experts with certified Master Electricians, comprehensive warranty protection, transparent pricing, and white-glove service. We handle everything: permits, inspections, rebate applications, and utility coordination. Our reputation is built on quality work and customer satisfaction—check our reviews!"
      },
      {
        q: "Do you offer free consultations and quotes?",
        a: "Yes, absolutely. Our solar assessments are completely free with no obligation. We'll evaluate your property, analyze your energy usage, provide detailed production estimates, review all financing and rebate options, and give you a transparent quote. Book online or call 587-284-3076."
      },
      {
        q: "What areas do you service?",
        a: "We serve Calgary and surrounding areas including Airdrie, Okotoks, Cochrane, Chestermere, and other nearby communities. Contact us to confirm service availability for your location."
      }
    ]
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const toggleQuestion = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <section className="pt-24 pb-12 md:pt-32 md:pb-16 relative overflow-hidden">
          <div className="container px-4 md:px-6 mx-auto relative z-10">
            <div className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center justify-center gap-2 px-4 py-2 mb-6 text-sm font-medium bg-purple-500/10 text-purple-600 rounded-full border border-purple-500/20">
                <HelpCircle className="h-4 w-4" />
                <span>Your Questions Answered</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-primary to-blue-600">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Everything you need to know about solar energy, financing, installation, and working with OnO Electric.
              </p>
            </div>
          </div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </section>

        <section className="py-20">
          <div className="container px-4 md:px-6 mx-auto max-w-5xl">
            {faqs.map((category, categoryIndex) => (
              <div 
                key={categoryIndex} 
                className={`mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${categoryIndex * 100}ms` }}
              >
                <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {categoryIndex + 1}
                  </div>
                  {category.category}
                </h2>
                
                <div className="space-y-4">
                  {category.questions.map((faq, questionIndex) => {
                    const isOpen = openIndex === `${categoryIndex}-${questionIndex}`;
                    return (
                      <div 
                        key={questionIndex} 
                        className="bg-card rounded-xl border shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        <button
                          onClick={() => toggleQuestion(categoryIndex, questionIndex)}
                          className="w-full text-left p-6 flex items-center justify-between gap-4 group"
                        >
                          <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                            {faq.q}
                          </h3>
                          <ChevronDown 
                            className={`h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`} 
                          />
                        </button>
                        <div 
                          className={`overflow-hidden transition-all duration-300 ${
                            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                          }`}
                        >
                          <div className="px-6 pb-6 text-muted-foreground leading-relaxed border-t pt-4">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-primary/5 via-purple-500/5 to-blue-500/5">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Still Have Questions?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Our solar experts are here to help. Get personalized answers and a free consultation for your home.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/#contact" 
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Contact Us
                </a>
                <a 
                  href="tel:5872843076" 
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-all duration-300"
                >
                  Call 587-284-3076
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
