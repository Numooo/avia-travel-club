import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Plane } from "lucide-react"

const destinations = [
  {
    city: "Moscow",
    country: "Russia",
    code: "SVO",
    price: 299,
    image: "https://images.unsplash.com/photo-1513326738677-b964603b136d?w=400&h=300&fit=crop",
  },
  {
    city: "Istanbul",
    country: "Turkey",
    code: "IST",
    price: 349,
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400&h=300&fit=crop",
  },
  {
    city: "Dubai",
    country: "UAE",
    code: "DXB",
    price: 449,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop",
  },
  {
    city: "Frankfurt",
    country: "Germany",
    code: "FRA",
    price: 549,
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=400&h=300&fit=crop",
  },
  {
    city: "Beijing",
    country: "China",
    code: "PEK",
    price: 599,
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&h=300&fit=crop",
  },
  {
    city: "New Delhi",
    country: "India",
    code: "DEL",
    price: 479,
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop",
  },
]

export function PopularDestinations() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Popular Destinations from Bishkek
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Discover our most booked routes with competitive fares
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest) => (
            <Link key={dest.city} href={`/flights/search?destination=${dest.code}`}>
              <Card className="group overflow-hidden transition-all hover:shadow-lg">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={dest.image}
                    alt={dest.city}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{dest.city}</h3>
                    <p className="text-sm text-white/80">{dest.country}</p>
                  </div>
                </div>
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Plane className="h-4 w-4" />
                    <span>FRU → {dest.code}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">From</p>
                    <p className="text-lg font-bold text-primary">${dest.price}</p>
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
