import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, Globe, Users, Award, Shield, Clock } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      {/* Hero */}
      <section className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4 bg-primary text-primary-foreground">About Us</Badge>
            <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl text-balance">
              Your Trusted Partner in Travel & Logistics
            </h1>
            <p className="text-lg text-muted-foreground">
              SkyLogix has been connecting Central Asia to the world since 2015, providing reliable travel and cargo services to thousands of satisfied customers.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-4 text-3xl font-bold text-foreground">Our Story</h2>
              <p className="mb-4 text-muted-foreground">
                Founded in Bishkek in 2015, SkyLogix began as a small travel agency with a big vision: to make international travel and shipping accessible to everyone in Central Asia.
              </p>
              <p className="mb-4 text-muted-foreground">
                Over the years, we&apos;ve grown into a comprehensive travel and logistics platform, offering flights, hotel bookings, tours, and air cargo services to destinations worldwide.
              </p>
              <p className="text-muted-foreground">
                Today, we serve over 50,000 customers annually and ship thousands of kilograms of cargo to destinations across Russia, Europe, and the Americas.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-primary/5">
                <CardContent className="p-6 text-center">
                  <p className="text-4xl font-bold text-primary">50K+</p>
                  <p className="text-sm text-muted-foreground">Customers Served</p>
                </CardContent>
              </Card>
              <Card className="bg-accent/5">
                <CardContent className="p-6 text-center">
                  <p className="text-4xl font-bold text-accent">100+</p>
                  <p className="text-sm text-muted-foreground">Destinations</p>
                </CardContent>
              </Card>
              <Card className="bg-accent/5">
                <CardContent className="p-6 text-center">
                  <p className="text-4xl font-bold text-accent">8+</p>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </CardContent>
              </Card>
              <Card className="bg-primary/5">
                <CardContent className="p-6 text-center">
                  <p className="text-4xl font-bold text-primary">24/7</p>
                  <p className="text-sm text-muted-foreground">Customer Support</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary/30 py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground">Our Values</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Shield, title: "Trust & Reliability", description: "We build lasting relationships through transparency and consistent service quality." },
              { icon: Clock, title: "Efficiency", description: "Time is valuable. We strive to make every process fast and hassle-free." },
              { icon: Users, title: "Customer First", description: "Your satisfaction is our priority. We listen, adapt, and deliver." },
              { icon: Globe, title: "Global Reach", description: "Connecting Central Asia to the world with extensive network partnerships." },
              { icon: Award, title: "Excellence", description: "We continuously improve our services to exceed expectations." },
              { icon: Plane, title: "Innovation", description: "Embracing technology to provide better travel and logistics solutions." },
            ].map((value, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <value.icon className="mb-4 h-10 w-10 text-primary" />
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
