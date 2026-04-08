import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Plane, Clock, ArrowRight } from "lucide-react"

const deals = [
  {
    id: 1,
    airline: "Aeroflot",
    from: { city: "Bishkek", code: "FRU" },
    to: { city: "Moscow", code: "SVO" },
    departTime: "06:30",
    arriveTime: "08:45",
    duration: "4h 15m",
    stops: "Direct",
    price: 249,
    originalPrice: 349,
    discount: 29,
  },
  {
    id: 2,
    airline: "Turkish Airlines",
    from: { city: "Bishkek", code: "FRU" },
    to: { city: "Istanbul", code: "IST" },
    departTime: "14:20",
    arriveTime: "18:30",
    duration: "6h 10m",
    stops: "Direct",
    price: 319,
    originalPrice: 449,
    discount: 29,
  },
  {
    id: 3,
    airline: "Air Astana",
    from: { city: "Bishkek", code: "FRU" },
    to: { city: "Dubai", code: "DXB" },
    departTime: "22:15",
    arriveTime: "04:30",
    duration: "5h 15m",
    stops: "1 stop",
    price: 389,
    originalPrice: 529,
    discount: 26,
  },
]

export function FlightDeals() {
  return (
    <section className="bg-secondary/30 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <Badge className="mb-4 bg-accent text-accent-foreground">Limited Time</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Hot Flight Deals
            </h2>
            <p className="mt-2 text-muted-foreground">
              Grab these special fares before they&apos;re gone
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {deals.map((deal) => (
            <Card key={deal.id} className="overflow-hidden transition-shadow hover:shadow-md">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  {/* Discount Badge */}
                  <div className="flex items-center justify-center bg-accent px-6 py-4 text-accent-foreground md:py-0">
                    <div className="text-center">
                      <p className="text-2xl font-bold">-{deal.discount}%</p>
                      <p className="text-xs">OFF</p>
                    </div>
                  </div>

                  {/* Flight Details */}
                  <div className="flex flex-1 flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
                    {/* Airline */}
                    <div className="min-w-[120px]">
                      <p className="font-semibold text-foreground">{deal.airline}</p>
                      <p className="text-sm text-muted-foreground">{deal.stops}</p>
                    </div>

                    {/* Route & Times */}
                    <div className="flex flex-1 items-center gap-4">
                      <div className="text-center">
                        <p className="text-xl font-bold text-foreground">{deal.departTime}</p>
                        <p className="text-sm text-muted-foreground">{deal.from.code}</p>
                      </div>

                      <div className="flex flex-1 flex-col items-center gap-1">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {deal.duration}
                        </div>
                        <div className="flex w-full items-center gap-1">
                          <div className="h-px flex-1 bg-border" />
                          <Plane className="h-4 w-4 text-primary" />
                          <div className="h-px flex-1 bg-border" />
                        </div>
                      </div>

                      <div className="text-center">
                        <p className="text-xl font-bold text-foreground">{deal.arriveTime}</p>
                        <p className="text-sm text-muted-foreground">{deal.to.code}</p>
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground line-through">
                          ${deal.originalPrice}
                        </p>
                        <p className="text-2xl font-bold text-primary">${deal.price}</p>
                      </div>
                      <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                        Book Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
