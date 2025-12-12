import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, DollarSign, Leaf, Sun } from "lucide-react";

export function Incentives() {
  return (
    <section id="incentives" className="py-16 bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge className="mb-4" variant="secondary">Government Rebates & Financing</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Alberta Solar Incentives</h2>
          <p className="text-muted-foreground text-lg">
            Maximize your investment with federal and municipal programs available to Calgary homeowners.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="bg-card border-primary/20">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
                <DollarSign className="h-6 w-6" />
              </div>
              <CardTitle>Canada Greener Homes Loan</CardTitle>
              <CardDescription>Federal Program</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                Interest-free financing to help you make your home more energy efficient.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Up to <strong>$40,000</strong> loan</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>0% Interest rate</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>10-year repayment term</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                <Leaf className="h-6 w-6" />
              </div>
              <CardTitle>CEIP Calgary</CardTitle>
              <CardDescription>Clean Energy Improvement Program</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                An innovative financing tool that allows property owners to pay for upgrades through property taxes.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Covers up to 100% of project costs</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Competitive interest rates</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Repayment tied to property, not owner</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center mb-4 text-emerald-600 dark:text-emerald-400">
                <DollarSign className="h-6 w-6" />
              </div>
              <CardTitle>Get Paid for Power</CardTitle>
              <CardDescription>Alberta Micro-Generation</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                Under Alberta's Micro-Generation Regulation (AR 27/2008), retailers must credit you for surplus solar exported to the grid.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Net-billing credits at your retail energy rate on every bill</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Excess credits can offset future months or be paid out by your retailer</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Stack with Solar Club or competitive export rates to maximize summer earnings</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-primary/20">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-yellow-100 dark:bg-yellow-900 flex items-center justify-center mb-4 text-yellow-600 dark:text-yellow-400">
                <Sun className="h-6 w-6" />
              </div>
              <CardTitle>Solar Club Loyalty</CardTitle>
              <CardDescription>Micro-Generation Credits</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                 Earn credits for the excess electricity your solar system generates.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>High export rates in summer</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Switch rates seasonally</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>Offset winter consumption costs</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
        
        <div className="mt-8 text-center">
            <p className="text-xs text-muted-foreground">
                *Program availability and terms are subject to change by government and municipal bodies. OnO Electric will assist you with current eligibility.
            </p>
        </div>
      </div>
    </section>
  );
}