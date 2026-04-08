"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  MapPin, 
  Calendar, 
  Users, 
  Star,
  ArrowRight
} from "lucide-react"

const featuredTours = [
  {
    id: 1,
    title: "Silk Road Adventure",
    destination: "Uzbekistan & Kyrgyzstan",
    image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=600&h=400&fit=crop",
    duration: "12 Days",
    groupSize: "Up to 15",
    price: 2499,
    rating: 4.9,
    reviews: 127,
    featured: true,
  },
  {
    id: 2,
    title: "Mountain Trekking Expedition",
    destination: "Tien Shan Mountains",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop",
    duration: "8 Days",
    groupSize: "Up to 10",
    price: 1899,
    rating: 4.8,
    reviews: 89,
    featured: false,
  },
  {
    id: 3,
    title: "Issyk-Kul Lake Retreat",
    destination: "Issyk-Kul Region",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop",
    duration: "5 Days",
    groupSize: "Up to 20",
    price: 899,
    rating: 4.7,
    reviews: 203,
    featured: false,
  },
  {
    id: 4,
    title: "Nomadic Culture Experience",
    destination: "Song Kul Lake",
    image: "https://images.unsplash.com/photo-1527824404775-dce343118ebc?w=600&h=400&fit=crop",
    duration: "6 Days",
    groupSize: "Up to 12",
    price: 1199,
    rating: 4.9,
    reviews: 156,
    featured: false,
  },
]

export function ToursPreviewSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Badge variant="secondary" className="mb-4">
              Tours & Holidays
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
              Discover Unforgettable Adventures
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Explore handpicked tours and holiday packages designed to create lasting memories
            </p>
          </div>
          <Link href="/tours">
            <Button variant="outline" className="gap-2">
              View All Tours
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Tour Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTours.map((tour) => (
            <Link key={tour.id} href={`/tours/${tour.id}`}>
              <Card className="group h-full overflow-hidden transition-all hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {tour.featured && (
                    <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground">
                      Featured
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <div className="mb-2 flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {tour.destination}
                  </div>
                  <h3 className="mb-3 text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                    {tour.title}
                  </h3>
                  <div className="mb-3 flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {tour.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {tour.groupSize}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-medium">{tour.rating}</span>
                      <span className="text-sm text-muted-foreground">
                        ({tour.reviews})
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">From</p>
                      <p className="text-lg font-bold text-primary">${tour.price}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
