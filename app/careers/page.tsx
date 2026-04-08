import Link from "next/link"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Briefcase, ChevronRight, Users, Heart, Zap } from "lucide-react"

const openPositions = [
  {
    title: "Senior Software Engineer",
    department: "Engineering",
    location: "Bishkek",
    type: "Full-time",
    description: "Build and scale our travel and logistics platform",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    description: "Create beautiful and intuitive user experiences",
  },
  {
    title: "Customer Support Specialist",
    department: "Support",
    location: "Bishkek",
    type: "Full-time",
    description: "Help our customers with travel and cargo inquiries",
  },
  {
    title: "Marketing Manager",
    department: "Marketing",
    location: "Bishkek",
    type: "Full-time",
    description: "Drive growth and brand awareness across Central Asia",
  },
  {
    title: "Cargo Operations Coordinator",
    department: "Operations",
    location: "Bishkek",
    type: "Full-time",
    description: "Manage logistics and cargo shipment operations",
  },
]

const benefits = [
  { icon: Heart, title: "Health Insurance", description: "Comprehensive medical coverage for you and family" },
  { icon: Users, title: "Team Events", description: "Regular team building and company retreats" },
  { icon: Zap, title: "Growth Budget", description: "Annual learning and development allowance" },
]

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      {/* Hero */}
      <section className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4 bg-accent text-accent-foreground">We&apos;re Hiring</Badge>
            <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl text-balance">
              Join Our Team
            </h1>
            <p className="text-lg text-muted-foreground">
              Help us connect Central Asia to the world. Build meaningful products that make travel and logistics accessible to everyone.
            </p>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        {/* Benefits */}
        <section className="mb-12">
          <h2 className="mb-6 text-center text-2xl font-bold text-foreground">Why Join SkyLogix?</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {benefits.map((benefit, i) => (
              <Card key={i}>
                <CardContent className="p-6 text-center">
                  <benefit.icon className="mx-auto mb-4 h-10 w-10 text-primary" />
                  <h3 className="mb-2 font-semibold text-foreground">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Open Positions */}
        <section>
          <h2 className="mb-6 text-2xl font-bold text-foreground">Open Positions</h2>
          <div className="space-y-4">
            {openPositions.map((position, i) => (
              <Card key={i} className="transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <Badge variant="outline">{position.department}</Badge>
                      <Badge variant="secondary">{position.type}</Badge>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{position.title}</h3>
                    <p className="text-sm text-muted-foreground">{position.description}</p>
                    <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {position.location}
                      </span>
                    </div>
                  </div>
                  <Button className="bg-primary text-primary-foreground">
                    Apply Now
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
