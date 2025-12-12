import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main className="py-20">
        <div className="container px-4 md:px-6 mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">Terms and Conditions</h1>
          <p className="text-muted-foreground mb-8">Last Updated: December 12, 2025</p>

          <div className="space-y-8 text-foreground">
            <section>
              <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using OnO Electric's website and services, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access our services. These terms apply to all visitors, users, and customers of OnO Electric's solar installation and electrical services in Calgary, Alberta.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Services Overview</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                OnO Electric provides the following services:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Residential and commercial solar panel installation</li>
                <li>Solar energy system design and consultation</li>
                <li>Electrical services and system integration</li>
                <li>Energy efficiency assessments</li>
                <li>Rebate application assistance</li>
                <li>System maintenance and warranty support</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Quotations and Estimates</h2>
              <p className="text-muted-foreground leading-relaxed">
                All quotes provided are estimates based on the information provided at the time of assessment. Final pricing may vary based on site inspection findings, permit requirements, utility connection fees, or unforeseen installation challenges. Quotes are valid for 30 days unless otherwise specified. We reserve the right to revise pricing if material costs or project scope changes significantly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Installation Process</h2>
              <h3 className="text-xl font-semibold mb-3 mt-6">Site Assessment</h3>
              <p className="text-muted-foreground leading-relaxed">
                Prior to installation, we will conduct a thorough site assessment including roof inspection, electrical panel evaluation, and structural analysis. Customers must provide accurate information about their property and grant access for assessment purposes.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">Permits and Approvals</h3>
              <p className="text-muted-foreground leading-relaxed">
                OnO Electric will obtain necessary permits and approvals from the City of Calgary and local utility companies. Customers are responsible for providing any required documentation and ensuring compliance with homeowner association rules or property restrictions.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">Installation Timeline</h3>
              <p className="text-muted-foreground leading-relaxed">
                Installation timelines are estimates and may be affected by weather conditions, permit processing times, equipment availability, or unforeseen circumstances. We will communicate any delays promptly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Payment Terms</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Payment terms will be outlined in your service agreement. Typical payment structure includes:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li><strong>Deposit:</strong> A deposit (typically 10-30%) is required to secure your installation date and order equipment</li>
                <li><strong>Progress Payments:</strong> Payments may be scheduled at key project milestones</li>
                <li><strong>Final Payment:</strong> Due upon project completion and system commissioning</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Late payments may incur additional fees. We accept payment via bank transfer, credit card, or certified cheque.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Warranties and Guarantees</h2>
              <h3 className="text-xl font-semibold mb-3 mt-6">Equipment Warranties</h3>
              <p className="text-muted-foreground leading-relaxed">
                Solar panels typically carry a 25-year manufacturer warranty. Inverters and other equipment carry manufacturer warranties ranging from 5-25 years. Full warranty details will be provided with your system documentation.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">Workmanship Warranty</h3>
              <p className="text-muted-foreground leading-relaxed">
                OnO Electric provides a workmanship warranty covering installation quality for a specified period (typically 5-10 years). This covers defects in installation workmanship but does not cover damage from external factors, improper maintenance, or unauthorized modifications.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">Warranty Limitations</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Warranties do not cover:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Damage from natural disasters, extreme weather, or acts of God</li>
                <li>Damage from vandalism, theft, or third-party actions</li>
                <li>Issues resulting from customer modifications or unauthorized repairs</li>
                <li>Normal wear and tear or cosmetic damage</li>
                <li>Roof repairs or structural work outside the installation scope</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Customer Responsibilities</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Customers agree to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Provide accurate information about their property and energy usage</li>
                <li>Ensure safe access to the installation site</li>
                <li>Maintain homeowner's insurance that covers solar installations</li>
                <li>Notify OnO Electric of any system issues promptly</li>
                <li>Refrain from making unauthorized modifications to the system</li>
                <li>Comply with utility company net metering requirements</li>
                <li>Perform basic maintenance as outlined in the owner's manual</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Cancellation and Refund Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Cancellations must be made in writing. If you cancel before equipment is ordered, deposits are refundable minus a processing fee (typically $500). Once equipment is ordered, deposits are non-refundable unless we are unable to complete the installation due to factors within our control. Custom-ordered equipment may incur restocking fees.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Performance Expectations</h2>
              <p className="text-muted-foreground leading-relaxed">
                Solar system performance estimates are based on historical weather data, roof orientation, and shading analysis. Actual performance may vary due to weather conditions, seasonal variations, panel degradation, or changes to property shading. OnO Electric does not guarantee specific energy production levels but will design systems to optimize performance based on site conditions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Liability and Indemnification</h2>
              <p className="text-muted-foreground leading-relaxed">
                OnO Electric maintains appropriate liability insurance and worker's compensation coverage. We are not liable for indirect, incidental, or consequential damages arising from service delays, equipment failures, or energy production variations. Our total liability is limited to the amount paid for services. Customers agree to indemnify OnO Electric against claims arising from unauthorized system modifications or failure to maintain the system properly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                All content on this website, including text, graphics, logos, and system designs, is the property of OnO Electric and protected by Canadian intellectual property laws. You may not reproduce, distribute, or create derivative works without our written permission.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms and Conditions are governed by the laws of the Province of Alberta and the federal laws of Canada applicable therein. Any disputes will be resolved in the courts of Calgary, Alberta.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Dispute Resolution</h2>
              <p className="text-muted-foreground leading-relaxed">
                In the event of a dispute, we encourage customers to contact us directly to resolve the matter amicably. If direct negotiation fails, disputes may be submitted to mediation before pursuing legal action. Both parties agree to act in good faith to resolve conflicts efficiently.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms and Conditions at any time. Changes will be posted on this page with an updated revision date. Continued use of our services after changes are posted constitutes acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Severability</h2>
              <p className="text-muted-foreground leading-relaxed">
                If any provision of these Terms and Conditions is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary, and the remaining provisions will remain in full force and effect.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                For questions about these Terms and Conditions or our services, please contact:
              </p>
              <div className="text-muted-foreground space-y-2">
                <p><strong>OnO Electric</strong></p>
                <p>Calgary, Alberta</p>
                <p>Email: <a href="mailto:ono.elect@gmail.com" className="text-primary hover:underline">ono.elect@gmail.com</a></p>
                <p>Phone: <a href="tel:5872843076" className="text-primary hover:underline">587-284-3076</a></p>
              </div>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t">
            <Link href="/" className="text-primary hover:underline font-semibold">
              ← Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
