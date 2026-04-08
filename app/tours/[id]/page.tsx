import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  MapPin, 
  Calendar, 
  Users, 
  Star,
  Check,
  X,
  Clock,
  ArrowLeft
} from "lucide-react"

// Mock tour data
const tour = {
  id: 1,
  title: "Silk Road Adventure",
  destination: "Uzbekistan & Kyrgyzstan",
  images: [
    "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=1200&h=600&fit=crop",
    "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1527824404775-dce343118ebc?w=600&h=400&fit=crop",
  ],
  duration: "12 Days",
  groupSize: "Up to 15",
  price: 2499,
  rating: 4.9,
  reviews: 127,
  category: "adventure",
  description: "Embark on an unforgettable journey along the ancient Silk Road, exploring the magnificent cities of Samarkand, Bukhara, and Khiva, before venturing into the stunning landscapes of Kyrgyzstan. This comprehensive tour offers a perfect blend of history, culture, and natural beauty.",
  highlights: [
    "Visit the iconic Registan Square in Samarkand",
    "Explore the ancient trading city of Bukhara",
    "Experience nomadic culture at Song Kul Lake",
    "Trek through the Tien Shan Mountains",
    "Stay in traditional yurt camps",
    "Enjoy authentic local cuisine",
  ],
  itinerary: [
    { day: 1, title: "Arrival in Tashkent", description: "Welcome to Uzbekistan! Transfer to hotel and evening city tour." },
    { day: 2, title: "Tashkent to Samarkand", description: "High-speed train to Samarkand. Visit Registan Square." },
    { day: 3, title: "Samarkand Exploration", description: "Full day exploring Shah-i-Zinda and Gur-e-Amir." },
    { day: 4, title: "Samarkand to Bukhara", description: "Scenic drive to Bukhara with stops at historical sites." },
    { day: 5, title: "Bukhara Old Town", description: "Walking tour of the ancient trading domes and madrasas." },
    { day: 6, title: "Bukhara to Khiva", description: "Desert crossing to the museum city of Khiva." },
    { day: 7, title: "Khiva Exploration", description: "Full day in the walled inner city Itchan Kala." },
    { day: 8, title: "Fly to Bishkek", description: "Flight to Kyrgyzstan's capital. Evening at leisure." },
    { day: 9, title: "Bishkek to Song Kul", description: "Journey to the high-altitude lake, overnight in yurt." },
    { day: 10, title: "Song Kul Lake", description: "Horse riding and hiking around the pristine lake." },
    { day: 11, title: "Song Kul to Bishkek", description: "Return via Kochkor with handicraft workshop visit." },
    { day: 12, title: "Departure", description: "Transfer to airport for departure." },
  ],
  inclusions: [
    "All domestic flights and ground transportation",
    "11 nights accommodation (hotels & yurt camps)",
    "Daily breakfast, 8 lunches, 6 dinners",
    "English-speaking guide throughout",
    "All entrance fees and permits",
    "Airport transfers",
  ],
  exclusions: [
    "International flights",
    "Travel insurance",
    "Visa fees",
    "Personal expenses",
    "Optional activities",
    "Tips and gratuities",
  ],
  nextDepartures: [
    { date: "May 15, 2026", spotsLeft: 4 },
    { date: "June 10, 2026", spotsLeft: 8 },
    { date: "July 5, 2026", spotsLeft: 12 },
    { date: "August 20, 2026", spotsLeft: 15 },
  ],
}

export default async function TourDetailPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b bg-secondary/30 py-4">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <Link 
              href="/tours" 
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Tours
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <section className="relative h-[400px] md:h-[500px]">
          <Image
            src={tour.images[0]}
            alt={tour.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="mx-auto max-w-7xl">
              <Badge className="mb-4 bg-accent text-accent-foreground capitalize">
                {tour.category}
              </Badge>
              <h1 className="mb-2 text-3xl font-bold text-white md:text-5xl">
                {tour.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-white/80">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {tour.destination}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {tour.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {tour.groupSize}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  {tour.rating} ({tour.reviews} reviews)
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="mb-6 w-full justify-start">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
                    <TabsTrigger value="inclusions">What&apos;s Included</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-8">
                    <div>
                      <h2 className="mb-4 text-2xl font-bold text-foreground">About This Tour</h2>
                      <p className="text-muted-foreground leading-relaxed">{tour.description}</p>
                    </div>

                    <div>
                      <h3 className="mb-4 text-xl font-semibold text-foreground">Tour Highlights</h3>
                      <ul className="grid gap-3 sm:grid-cols-2">
                        {tour.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                            <span className="text-muted-foreground">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Image Gallery */}
                    <div>
                      <h3 className="mb-4 text-xl font-semibold text-foreground">Gallery</h3>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {tour.images.slice(1).map((image, index) => (
                          <div key={index} className="relative aspect-[4/3] overflow-hidden rounded-lg">
                            <Image
                              src={image}
                              alt={`${tour.title} - Image ${index + 2}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="itinerary" className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">Day-by-Day Itinerary</h2>
                    <div className="space-y-4">
                      {tour.itinerary.map((day) => (
                        <Card key={day.day}>
                          <CardContent className="flex gap-4 p-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                              <span className="text-sm font-bold">{day.day}</span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-foreground">{day.title}</h4>
                              <p className="text-sm text-muted-foreground">{day.description}</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="inclusions" className="space-y-8">
                    <div>
                      <h3 className="mb-4 text-xl font-semibold text-foreground">Included</h3>
                      <ul className="space-y-3">
                        {tour.inclusions.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                            <span className="text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="mb-4 text-xl font-semibold text-foreground">Not Included</h3>
                      <ul className="space-y-3">
                        {tour.exclusions.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <X className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                            <span className="text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar - Booking Card */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardHeader>
                    <div className="flex items-baseline justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">From</p>
                        <CardTitle className="text-3xl text-primary">${tour.price}</CardTitle>
                      </div>
                      <p className="text-sm text-muted-foreground">per person</p>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="mb-3 font-semibold text-foreground">Upcoming Departures</h4>
                      <div className="space-y-2">
                        {tour.nextDepartures.map((departure, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between rounded-lg border p-3"
                          >
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm font-medium">{departure.date}</span>
                            </div>
                            <Badge variant="secondary">
                              {departure.spotsLeft} spots
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
                      Book This Tour
                    </Button>

                    <Button variant="outline" className="w-full" size="lg">
                      Request Custom Date
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      Free cancellation up to 30 days before departure
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
