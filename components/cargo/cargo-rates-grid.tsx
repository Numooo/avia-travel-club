import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const rates = [
  {
    region: "Russia",
    flag: "🇷🇺",
    destinations: ["Moscow", "St. Petersburg", "Novosibirsk", "Yekaterinburg"],
    price: "$1",
    unit: "per kg",
    deliveryTime: "2-3 days",
    popular: true,
  },
  {
    region: "Europe",
    flag: "🇪🇺",
    destinations: ["Frankfurt", "Paris", "London", "Amsterdam"],
    price: "$1.5",
    unit: "per kg",
    deliveryTime: "3-5 days",
    popular: false,
  },
  {
    region: "Americas",
    flag: "🌎",
    destinations: ["New York", "Los Angeles", "Miami", "Toronto"],
    price: "$2.5",
    unit: "per kg",
    deliveryTime: "5-7 days",
    popular: false,
  },
  {
    region: "Asia",
    flag: "🌏",
    destinations: ["Dubai", "Beijing", "Singapore", "Tokyo"],
    price: "$2",
    unit: "per kg",
    deliveryTime: "3-5 days",
    popular: false,
  },
]

export function CargoRatesGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <Badge className="mb-4 bg-accent text-accent-foreground">
            Promotional Rates
          </Badge>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Competitive Air Cargo Rates from Bishkek
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Take advantage of our special promotional rates to ship your cargo worldwide
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {rates.map((rate) => (
            <Card 
              key={rate.region}
              className={`relative overflow-hidden transition-all hover:shadow-lg ${
                rate.popular ? "ring-2 ring-accent" : ""
              }`}
            >
              {rate.popular && (
                <div className="absolute right-0 top-0 bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  Best Value
                </div>
              )}
              <CardContent className="p-6">
                <div className="mb-4 text-center">
                  <span className="text-4xl">{rate.flag}</span>
                </div>
                <h3 className="mb-2 text-center text-xl font-bold text-foreground">
                  {rate.region}
                </h3>
                <div className="mb-4 text-center">
                  <span className="text-3xl font-bold text-accent">{rate.price}</span>
                  <span className="text-muted-foreground"> {rate.unit}</span>
                </div>
                <div className="mb-4 rounded-lg bg-secondary p-3 text-center text-sm text-muted-foreground">
                  Delivery: {rate.deliveryTime}
                </div>
                <div>
                  <p className="mb-2 text-xs font-semibold text-muted-foreground uppercase">
                    Popular Destinations
                  </p>
                  <ul className="space-y-1">
                    {rate.destinations.map((dest) => (
                      <li key={dest} className="text-sm text-muted-foreground">
                        • {dest}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          * Rates are starting prices and may vary based on cargo type, weight, and dimensions. 
          Contact us for a detailed quote.
        </p>
      </div>
    </section>
  )
}
