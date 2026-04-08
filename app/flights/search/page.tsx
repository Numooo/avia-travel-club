"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { 
  Plane, 
  Clock, 
  ArrowRight, 
  Filter,
  SortAsc,
  X
} from "lucide-react"
import { cn } from "@/lib/utils"

// Mock flight data
const flights = [
  {
    id: 1,
    airline: "Aeroflot",
    logo: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=60&h=60&fit=crop",
    from: { city: "Bishkek", code: "FRU", time: "06:30" },
    to: { city: "Moscow", code: "SVO", time: "08:45" },
    duration: "4h 15m",
    stops: 0,
    price: 299,
    class: "Economy",
  },
  {
    id: 2,
    airline: "Turkish Airlines",
    logo: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=60&h=60&fit=crop",
    from: { city: "Bishkek", code: "FRU", time: "09:15" },
    to: { city: "Moscow", code: "DME", time: "13:30" },
    duration: "6h 15m",
    stops: 1,
    price: 249,
    class: "Economy",
  },
  {
    id: 3,
    airline: "Air Astana",
    logo: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=60&h=60&fit=crop",
    from: { city: "Bishkek", code: "FRU", time: "14:00" },
    to: { city: "Moscow", code: "SVO", time: "16:20" },
    duration: "4h 20m",
    stops: 0,
    price: 329,
    class: "Economy",
  },
  {
    id: 4,
    airline: "S7 Airlines",
    logo: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=60&h=60&fit=crop",
    from: { city: "Bishkek", code: "FRU", time: "18:45" },
    to: { city: "Moscow", code: "DME", time: "21:00" },
    duration: "4h 15m",
    stops: 0,
    price: 279,
    class: "Economy",
  },
  {
    id: 5,
    airline: "Ural Airlines",
    logo: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=60&h=60&fit=crop",
    from: { city: "Bishkek", code: "FRU", time: "23:30" },
    to: { city: "Moscow", code: "VKO", time: "03:50" },
    duration: "5h 20m",
    stops: 1,
    price: 219,
    class: "Economy",
  },
]

const airlines = ["Aeroflot", "Turkish Airlines", "Air Astana", "S7 Airlines", "Ural Airlines"]

export default function FlightSearchResultsPage() {
  const [priceRange, setPriceRange] = useState([0, 500])
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([])
  const [stopsFilter, setStopsFilter] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState<"price" | "duration" | "departure">("price")
  const [showFilters, setShowFilters] = useState(false)

  const toggleAirline = (airline: string) => {
    setSelectedAirlines((prev) =>
      prev.includes(airline) ? prev.filter((a) => a !== airline) : [...prev, airline]
    )
  }

  const filteredFlights = flights
    .filter((flight) => {
      if (selectedAirlines.length > 0 && !selectedAirlines.includes(flight.airline)) {
        return false
      }
      if (stopsFilter !== null && flight.stops !== stopsFilter) {
        return false
      }
      if (flight.price < priceRange[0] || flight.price > priceRange[1]) {
        return false
      }
      return true
    })
    .sort((a, b) => {
      if (sortBy === "price") return a.price - b.price
      if (sortBy === "duration") {
        const aDur = parseInt(a.duration)
        const bDur = parseInt(b.duration)
        return aDur - bDur
      }
      return a.from.time.localeCompare(b.from.time)
    })

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 bg-secondary/20">
        {/* Search Summary */}
        <div className="bg-primary py-6">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div className="text-primary-foreground">
                <h1 className="text-2xl font-bold">Bishkek → Moscow</h1>
                <p className="text-primary-foreground/80">
                  Mon, Apr 15 • 1 Passenger • Economy
                </p>
              </div>
              <Button variant="outline" className="border-white/30 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground">
                Modify Search
              </Button>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          <div className="flex gap-8">
            {/* Filters Sidebar */}
            <aside className={cn(
              "w-72 shrink-0 space-y-6",
              showFilters ? "fixed inset-0 z-50 bg-background p-6 lg:relative lg:p-0" : "hidden lg:block"
            )}>
              <div className="flex items-center justify-between lg:hidden">
                <h2 className="text-lg font-semibold">Filters</h2>
                <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Price Range */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="mb-4 font-semibold text-foreground">Price Range</h3>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={500}
                    step={10}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Stops */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="mb-4 font-semibold text-foreground">Stops</h3>
                  <div className="space-y-3">
                    {[
                      { value: null, label: "Any" },
                      { value: 0, label: "Direct only" },
                      { value: 1, label: "1 stop" },
                    ].map((option) => (
                      <label
                        key={option.label}
                        className="flex cursor-pointer items-center gap-3"
                      >
                        <Checkbox
                          checked={stopsFilter === option.value}
                          onCheckedChange={() => setStopsFilter(option.value)}
                        />
                        <span className="text-sm">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Airlines */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="mb-4 font-semibold text-foreground">Airlines</h3>
                  <div className="space-y-3">
                    {airlines.map((airline) => (
                      <label
                        key={airline}
                        className="flex cursor-pointer items-center gap-3"
                      >
                        <Checkbox
                          checked={selectedAirlines.includes(airline)}
                          onCheckedChange={() => toggleAirline(airline)}
                        />
                        <span className="text-sm">{airline}</span>
                      </label>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </aside>

            {/* Results */}
            <div className="flex-1">
              {/* Sort & Filter Bar */}
              <div className="mb-6 flex items-center justify-between">
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">{filteredFlights.length}</span> flights found
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="lg:hidden"
                    onClick={() => setShowFilters(true)}
                  >
                    <Filter className="mr-2 h-4 w-4" />
                    Filters
                  </Button>
                  <div className="flex items-center gap-2">
                    <SortAsc className="h-4 w-4 text-muted-foreground" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                      className="rounded-md border border-input bg-background px-3 py-1.5 text-sm"
                    >
                      <option value="price">Price: Low to High</option>
                      <option value="duration">Duration: Shortest</option>
                      <option value="departure">Departure: Earliest</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Flight Cards */}
              <div className="space-y-4">
                {filteredFlights.map((flight) => (
                  <Card key={flight.id} className="overflow-hidden transition-shadow hover:shadow-md">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        <div className="flex flex-1 flex-col gap-4 p-6 md:flex-row md:items-center">
                          {/* Airline */}
                          <div className="flex items-center gap-3 md:min-w-[140px]">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                              <Plane className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-foreground">{flight.airline}</p>
                              <p className="text-xs text-muted-foreground">{flight.class}</p>
                            </div>
                          </div>

                          {/* Route */}
                          <div className="flex flex-1 items-center gap-4">
                            <div className="text-center">
                              <p className="text-xl font-bold text-foreground">{flight.from.time}</p>
                              <p className="text-sm text-muted-foreground">{flight.from.code}</p>
                            </div>

                            <div className="flex flex-1 flex-col items-center gap-1">
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {flight.duration}
                              </div>
                              <div className="flex w-full items-center gap-1">
                                <div className="h-px flex-1 bg-border" />
                                {flight.stops === 0 ? (
                                  <Badge variant="secondary" className="text-xs">Direct</Badge>
                                ) : (
                                  <Badge variant="outline" className="text-xs">{flight.stops} stop</Badge>
                                )}
                                <div className="h-px flex-1 bg-border" />
                              </div>
                            </div>

                            <div className="text-center">
                              <p className="text-xl font-bold text-foreground">{flight.to.time}</p>
                              <p className="text-sm text-muted-foreground">{flight.to.code}</p>
                            </div>
                          </div>
                        </div>

                        {/* Price & CTA */}
                        <div className="flex items-center justify-between gap-4 border-t bg-secondary/30 p-6 md:flex-col md:justify-center md:border-l md:border-t-0">
                          <div className="text-center">
                            <p className="text-xs text-muted-foreground">From</p>
                            <p className="text-2xl font-bold text-primary">${flight.price}</p>
                          </div>
                          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                            Select
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
