"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Package, 
  Truck, 
  Globe, 
  ArrowRight,
  BadgeCheck,
  Clock,
  Shield
} from "lucide-react"

const cargoRates = [
  {
    route: "Bishkek → Moscow",
    price: "$1",
    unit: "per kg",
    flag: "🇷🇺",
    popular: true,
  },
  {
    route: "Bishkek → Europe",
    price: "$1.5",
    unit: "per kg",
    flag: "🇪🇺",
    popular: false,
  },
  {
    route: "Bishkek → Americas",
    price: "$2.5",
    unit: "per kg",
    flag: "🌎",
    popular: false,
  },
]

const features = [
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Express air freight with quick turnaround times",
  },
  {
    icon: Shield,
    title: "Secure Handling",
    description: "Full insurance coverage and careful handling",
  },
  {
    icon: BadgeCheck,
    title: "Trusted Partner",
    description: "10+ years of reliable cargo services",
  },
]

export function CargoPromoSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 md:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-white" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="text-primary-foreground">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium">
              <Package className="h-4 w-4" />
              Special Cargo Rates
            </div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-balance">
              Air Freight Services at Unbeatable Prices
            </h2>
            <p className="mb-8 text-lg text-primary-foreground/80 leading-relaxed">
              Ship your cargo worldwide with our competitive air freight rates. 
              From documents to heavy goods, we handle it all with care and precision.
            </p>

            {/* Features */}
            <div className="mb-8 grid gap-4 sm:grid-cols-3">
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

            <div className="flex flex-wrap gap-4">
              <Link href="/cargo">
                <Button 
                  size="lg" 
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Get a Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/cargo/calculator">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white/30 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
                >
                  <Truck className="mr-2 h-4 w-4" />
                  Cargo Calculator
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Content - Rate Cards */}
          <div className="flex flex-col justify-center gap-4">
            {cargoRates.map((rate, index) => (
              <Card 
                key={rate.route} 
                className={`relative overflow-hidden transition-all hover:scale-[1.02] hover:shadow-xl ${
                  rate.popular ? "ring-2 ring-accent" : ""
                }`}
              >
                {rate.popular && (
                  <div className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    Most Popular
                  </div>
                )}
                <CardContent className="flex items-center gap-6 p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-3xl">
                    {rate.flag}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Route</p>
                    <p className="text-lg font-semibold text-foreground">{rate.route}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Starting from</p>
                    <p className="text-2xl font-bold text-accent">
                      {rate.price}
                      <span className="text-base font-normal text-muted-foreground"> {rate.unit}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-primary-foreground/70">
              <Globe className="h-4 w-4" />
              <span>Worldwide destinations available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
