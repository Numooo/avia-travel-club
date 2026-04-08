"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  MapPin, 
  Calendar, 
  Users, 
  Star,
  Search,
  Filter
} from "lucide-react"
import { cn } from "@/lib/utils"

const tours = [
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
    category: "adventure",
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
    category: "adventure",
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
    category: "relaxation",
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
    category: "cultural",
    featured: false,
  },
  {
    id: 5,
    title: "Ala Archa National Park Tour",
    destination: "Ala Archa",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    duration: "2 Days",
    groupSize: "Up to 25",
    price: 299,
    rating: 4.6,
    reviews: 312,
    category: "nature",
    featured: false,
  },
  {
    id: 6,
    title: "Bishkek City & Culture Tour",
    destination: "Bishkek",
    image: "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=600&h=400&fit=crop",
    duration: "1 Day",
    groupSize: "Up to 30",
    price: 99,
    rating: 4.5,
    reviews: 445,
    category: "cultural",
    featured: false,
  },
  {
    id: 7,
    title: "Ski Adventure in Karakol",
    destination: "Karakol Ski Resort",
    image: "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=600&h=400&fit=crop",
    duration: "4 Days",
    groupSize: "Up to 12",
    price: 799,
    rating: 4.7,
    reviews: 178,
    category: "adventure",
    featured: false,
  },
  {
    id: 8,
    title: "Arslanbob Walnut Forest",
    destination: "Arslanbob",
    image: "https://images.unsplash.com/photo-1476362555312-ab9e108a0b7e?w=600&h=400&fit=crop",
    duration: "3 Days",
    groupSize: "Up to 15",
    price: 449,
    rating: 4.8,
    reviews: 134,
    category: "nature",
    featured: false,
  },
]

const categories = [
  { value: "all", label: "All Categories" },
  { value: "adventure", label: "Adventure" },
  { value: "cultural", label: "Cultural" },
  { value: "nature", label: "Nature" },
  { value: "relaxation", label: "Relaxation" },
]

const durations = [
  { value: "all", label: "Any Duration" },
  { value: "short", label: "1-3 Days" },
  { value: "medium", label: "4-7 Days" },
  { value: "long", label: "8+ Days" },
]

export default function ToursPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [duration, setDuration] = useState("all")
  const [sortBy, setSortBy] = useState("featured")

  const filteredTours = tours
    .filter((tour) => {
      if (searchQuery && !tour.title.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }
      if (category !== "all" && tour.category !== category) {
        return false
      }
      if (duration !== "all") {
        const days = parseInt(tour.duration)
        if (duration === "short" && days > 3) return false
        if (duration === "medium" && (days < 4 || days > 7)) return false
        if (duration === "long" && days < 8) return false
      }
      return true
    })
    .sort((a, b) => {
      if (sortBy === "featured") return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
      if (sortBy === "price-low") return a.price - b.price
      if (sortBy === "price-high") return b.price - a.price
      if (sortBy === "rating") return b.rating - a.rating
      return 0
    })

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-primary py-16 md:py-24">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white" />
            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-white" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 text-center text-primary-foreground lg:px-8">
            <h1 className="mb-4 text-3xl font-bold md:text-5xl text-balance">
              Explore Our Tours & Holidays
            </h1>
            <p className="mx-auto max-w-2xl text-primary-foreground/80">
              Discover breathtaking landscapes, rich cultures, and unforgettable adventures across Central Asia
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="border-b bg-card py-6">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-1 gap-4">
                <div className="relative flex-1 md:max-w-xs">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search tours..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-[160px]">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={duration} onValueChange={setDuration}>
                  <SelectTrigger className="w-[140px]">
                    <Calendar className="mr-2 h-4 w-4" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {durations.map((dur) => (
                      <SelectItem key={dur.value} value={dur.value}>
                        {dur.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Tours Grid */}
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <p className="mb-6 text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredTours.length}</span> tours
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredTours.map((tour) => (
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
                      <Badge 
                        variant="secondary" 
                        className="absolute right-3 top-3 capitalize"
                      >
                        {tour.category}
                      </Badge>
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
      </main>
      <SiteFooter />
    </div>
  )
}
