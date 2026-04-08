"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  MapPin,
  Star,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Waves,
  Users,
  Calendar,
  Search,
  SlidersHorizontal,
  Heart,
  Grid,
  List,
} from "lucide-react"

const hotels = [
  {
    id: 1,
    name: "Hyatt Regency Bishkek",
    location: "Bishkek, Kyrgyzstan",
    rating: 4.8,
    stars: 5,
    price: 145,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
    amenities: ["wifi", "parking", "pool", "gym", "breakfast"],
    reviews: 324,
    discount: 15,
  },
  {
    id: 2,
    name: "Sheraton Moscow",
    location: "Moscow, Russia",
    rating: 4.6,
    stars: 5,
    price: 189,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop",
    amenities: ["wifi", "parking", "pool", "gym"],
    reviews: 567,
    discount: 0,
  },
  {
    id: 3,
    name: "Grand Hotel Almaty",
    location: "Almaty, Kazakhstan",
    rating: 4.5,
    stars: 4,
    price: 98,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=300&fit=crop",
    amenities: ["wifi", "breakfast", "gym"],
    reviews: 245,
    discount: 10,
  },
  {
    id: 4,
    name: "Radisson Blu Tashkent",
    location: "Tashkent, Uzbekistan",
    rating: 4.7,
    stars: 5,
    price: 125,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=300&fit=crop",
    amenities: ["wifi", "parking", "pool", "breakfast"],
    reviews: 189,
    discount: 20,
  },
  {
    id: 5,
    name: "Issyk-Kul Aurora",
    location: "Cholpon-Ata, Kyrgyzstan",
    rating: 4.4,
    stars: 4,
    price: 85,
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop",
    amenities: ["wifi", "parking", "pool", "breakfast"],
    reviews: 156,
    discount: 0,
  },
  {
    id: 6,
    name: "Dushanbe Serena Hotel",
    location: "Dushanbe, Tajikistan",
    rating: 4.6,
    stars: 5,
    price: 135,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop",
    amenities: ["wifi", "parking", "gym", "breakfast"],
    reviews: 98,
    discount: 5,
  },
]

const amenityIcons: Record<string, React.ReactNode> = {
  wifi: <Wifi className="h-4 w-4" />,
  parking: <Car className="h-4 w-4" />,
  breakfast: <Coffee className="h-4 w-4" />,
  gym: <Dumbbell className="h-4 w-4" />,
  pool: <Waves className="h-4 w-4" />,
}

const amenityLabels: Record<string, string> = {
  wifi: "Free WiFi",
  parking: "Parking",
  breakfast: "Breakfast",
  gym: "Fitness Center",
  pool: "Pool",
}

export default function HotelsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [priceRange, setPriceRange] = useState([0, 300])
  const [selectedStars, setSelectedStars] = useState<number[]>([])
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("recommended")
  const [destination, setDestination] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("2")

  const toggleStar = (star: number) => {
    setSelectedStars((prev) =>
      prev.includes(star) ? prev.filter((s) => s !== star) : [...prev, star]
    )
  }

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    )
  }

  const filteredHotels = hotels.filter((hotel) => {
    const priceMatch = hotel.price >= priceRange[0] && hotel.price <= priceRange[1]
    const starsMatch = selectedStars.length === 0 || selectedStars.includes(hotel.stars)
    const amenitiesMatch =
      selectedAmenities.length === 0 ||
      selectedAmenities.every((amenity) => hotel.amenities.includes(amenity))
    return priceMatch && starsMatch && amenitiesMatch
  })

  const sortedHotels = [...filteredHotels].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      default:
        return b.discount - a.discount
    }
  })

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Search Header */}
      <section className="border-b bg-secondary/30 py-8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="mb-6 text-3xl font-bold text-foreground">Find Your Perfect Stay</h1>
          <Card>
            <CardContent className="p-4">
              <div className="grid gap-4 md:grid-cols-5">
                <div className="md:col-span-1">
                  <Label className="mb-1 block text-xs text-muted-foreground">Destination</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Where are you going?"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="md:col-span-1">
                  <Label className="mb-1 block text-xs text-muted-foreground">Check-in</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="md:col-span-1">
                  <Label className="mb-1 block text-xs text-muted-foreground">Check-out</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="md:col-span-1">
                  <Label className="mb-1 block text-xs text-muted-foreground">Guests</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Select value={guests} onValueChange={setGuests}>
                      <SelectTrigger className="pl-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Guest</SelectItem>
                        <SelectItem value="2">2 Guests</SelectItem>
                        <SelectItem value="3">3 Guests</SelectItem>
                        <SelectItem value="4">4 Guests</SelectItem>
                        <SelectItem value="5">5+ Guests</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex items-end">
                  <Button className="w-full bg-primary text-primary-foreground">
                    <Search className="mr-2 h-4 w-4" />
                    Search
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <Card>
              <CardContent className="p-4">
                <div className="mb-6 flex items-center gap-2">
                  <SlidersHorizontal className="h-5 w-5 text-primary" />
                  <h2 className="font-semibold text-foreground">Filters</h2>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <Label className="mb-3 block text-sm font-medium text-foreground">
                    Price per night
                  </Label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={300}
                    min={0}
                    step={10}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}+</span>
                  </div>
                </div>

                {/* Star Rating */}
                <div className="mb-6">
                  <Label className="mb-3 block text-sm font-medium text-foreground">
                    Star Rating
                  </Label>
                  <div className="space-y-2">
                    {[5, 4, 3].map((star) => (
                      <div key={star} className="flex items-center gap-2">
                        <Checkbox
                          id={`star-${star}`}
                          checked={selectedStars.includes(star)}
                          onCheckedChange={() => toggleStar(star)}
                        />
                        <Label
                          htmlFor={`star-${star}`}
                          className="flex cursor-pointer items-center gap-1 text-sm text-foreground"
                        >
                          {Array.from({ length: star }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-4 w-4 fill-accent text-accent"
                            />
                          ))}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <Label className="mb-3 block text-sm font-medium text-foreground">
                    Amenities
                  </Label>
                  <div className="space-y-2">
                    {Object.entries(amenityLabels).map(([key, label]) => (
                      <div key={key} className="flex items-center gap-2">
                        <Checkbox
                          id={`amenity-${key}`}
                          checked={selectedAmenities.includes(key)}
                          onCheckedChange={() => toggleAmenity(key)}
                        />
                        <Label
                          htmlFor={`amenity-${key}`}
                          className="flex cursor-pointer items-center gap-2 text-sm text-foreground"
                        >
                          {amenityIcons[key]}
                          {label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Hotel Listings */}
          <div className="lg:col-span-3">
            {/* Sort and View Controls */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">{sortedHotels.length}</span> hotels
                found
              </p>
              <div className="flex items-center gap-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recommended">Recommended</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Guest Rating</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex rounded-lg border">
                  <Button
                    variant={viewMode === "grid" ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Hotel Cards */}
            <div
              className={
                viewMode === "grid"
                  ? "grid gap-6 sm:grid-cols-2"
                  : "space-y-4"
              }
            >
              {sortedHotels.map((hotel) => (
                <Card
                  key={hotel.id}
                  className={`overflow-hidden transition-shadow hover:shadow-lg ${
                    viewMode === "list" ? "flex flex-col md:flex-row" : ""
                  }`}
                >
                  <div
                    className={`relative ${
                      viewMode === "list" ? "h-48 md:h-auto md:w-72" : "h-48"
                    }`}
                  >
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="h-full w-full object-cover"
                    />
                    {hotel.discount > 0 && (
                      <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground">
                        {hotel.discount}% OFF
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-3 top-3 h-8 w-8 rounded-full bg-background/80 hover:bg-background"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardContent className="flex-1 p-4">
                    <div className="mb-2 flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{hotel.name}</h3>
                        <p className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {hotel.location}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: hotel.stars }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3 w-3 fill-accent text-accent"
                          />
                        ))}
                      </div>
                    </div>
                    <div className="mb-3 flex flex-wrap gap-2">
                      {hotel.amenities.slice(0, 4).map((amenity) => (
                        <span
                          key={amenity}
                          className="flex items-center gap-1 text-xs text-muted-foreground"
                        >
                          {amenityIcons[amenity]}
                          {amenityLabels[amenity]}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-end justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {hotel.rating}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          ({hotel.reviews} reviews)
                        </span>
                      </div>
                      <div className="text-right">
                        {hotel.discount > 0 && (
                          <p className="text-sm text-muted-foreground line-through">
                            ${Math.round(hotel.price / (1 - hotel.discount / 100))}
                          </p>
                        )}
                        <p className="text-lg font-bold text-foreground">
                          ${hotel.price}
                          <span className="text-sm font-normal text-muted-foreground">
                            /night
                          </span>
                        </p>
                      </div>
                    </div>
                    <Button className="mt-4 w-full bg-primary text-primary-foreground">
                      View Rooms
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
