import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { CargoCalculator } from "@/components/cargo/cargo-calculator"
import { CargoRatesGrid } from "@/components/cargo/cargo-rates-grid"
import { CargoServices } from "@/components/cargo/cargo-services"
import { CargoRequestForm } from "@/components/cargo/cargo-request-form"
import { Badge } from "@/components/ui/badge"
import { Package, Truck, Plane, Globe } from "lucide-react"

const features = [
  {
    icon: Plane,
    title: "Air Freight",
    description: "Fast and reliable air cargo services to destinations worldwide",
  },
  {
    icon: Package,
    title: "All Cargo Types",
    description: "From documents to heavy machinery, we handle it all",
  },
  {
    icon: Truck,
    title: "Door-to-Door",
    description: "Complete logistics solutions from pickup to delivery",
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Partnerships with major airlines across 100+ countries",
  },
]

export default function CargoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary py-16 md:py-24">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white" />
            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-white" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="text-primary-foreground">
                <Badge className="mb-6 bg-accent text-accent-foreground">
                  Special Rates Available
                </Badge>
                <h1 className="mb-6 text-3xl font-bold md:text-5xl text-balance">
                  Air Cargo Services at Unbeatable Prices
                </h1>
                <p className="mb-8 text-lg text-primary-foreground/80 leading-relaxed">
                  Ship your cargo worldwide with our competitive air freight rates. 
                  From Bishkek to Moscow, Europe, and the Americas - we deliver with speed and reliability.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {features.map((feature) => (
                    <div key={feature.title} className="flex items-start gap-3">
                      <div className="rounded-lg bg-white/20 p-2">
                        <feature.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{feature.title}</h3>
                        <p className="text-sm text-primary-foreground/70">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <CargoCalculator />
              </div>
            </div>
          </div>
        </section>

        <CargoRatesGrid />
        <CargoServices />
        <CargoRequestForm />
      </main>
      <SiteFooter />
    </div>
  )
}
