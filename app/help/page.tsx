import Link from "next/link"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Search, 
  Plane, 
  Building2, 
  Map, 
  Package, 
  CreditCard, 
  User, 
  MessageSquare,
  ChevronRight,
  Phone,
  Mail
} from "lucide-react"

const helpCategories = [
  {
    icon: Plane,
    title: "Flights",
    description: "Booking, changes, refunds",
    articles: 12,
    href: "/help/flights",
  },
  {
    icon: Building2,
    title: "Hotels",
    description: "Reservations, cancellations",
    articles: 8,
    href: "/help/hotels",
  },
  {
    icon: Map,
    title: "Tours & Holidays",
    description: "Package tours, custom trips",
    articles: 10,
    href: "/help/tours",
  },
  {
    icon: Package,
    title: "Cargo & Shipping",
    description: "Tracking, rates, customs",
    articles: 15,
    href: "/help/cargo",
  },
  {
    icon: CreditCard,
    title: "Payments",
    description: "Methods, refunds, invoices",
    articles: 7,
    href: "/help/payments",
  },
  {
    icon: User,
    title: "Account",
    description: "Profile, settings, security",
    articles: 9,
    href: "/help/account",
  },
]

const popularArticles = [
  { title: "How to change or cancel a flight booking", category: "Flights" },
  { title: "Cargo tracking: How to track your shipment", category: "Cargo" },
  { title: "Payment methods accepted", category: "Payments" },
  { title: "How to request a refund", category: "Payments" },
  { title: "Baggage allowance and restrictions", category: "Flights" },
  { title: "Customs documentation for international cargo", category: "Cargo" },
]

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      {/* Hero */}
      <section className="bg-secondary/30 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4 bg-primary text-primary-foreground">Help Center</Badge>
            <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              How can we help you?
            </h1>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search for help articles..." 
                className="h-12 pl-12 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        {/* Categories */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-foreground">Browse by Category</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {helpCategories.map((category) => (
              <Link key={category.title} href={category.href}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <category.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{category.title}</h3>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                      <p className="mt-2 text-xs text-primary">{category.articles} articles</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular Articles */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-foreground">Popular Articles</h2>
          <Card>
            <CardContent className="divide-y p-0">
              {popularArticles.map((article, i) => (
                <Link 
                  key={i} 
                  href="#"
                  className="flex items-center justify-between p-4 transition-colors hover:bg-secondary/50"
                >
                  <div>
                    <p className="font-medium text-foreground">{article.title}</p>
                    <Badge variant="secondary" className="mt-1 text-xs">{article.category}</Badge>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </Link>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Contact Support */}
        <section>
          <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 text-center">
              <MessageSquare className="mx-auto mb-4 h-12 w-12 text-primary" />
              <h2 className="mb-2 text-2xl font-bold text-foreground">Still need help?</h2>
              <p className="mb-6 text-muted-foreground">
                Our support team is available 24/7 to assist you with any questions.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Link href="/contact">
                  <Button className="gap-2 bg-primary text-primary-foreground">
                    <Mail className="h-4 w-4" />
                    Contact Us
                  </Button>
                </Link>
                <Button variant="outline" className="gap-2">
                  <Phone className="h-4 w-4" />
                  +996 312 123 456
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
