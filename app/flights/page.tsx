import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { FlightSearchWidget } from "@/components/search/flight-search-widget"
import { PopularDestinations } from "@/components/flights/popular-destinations"
import { FlightDeals } from "@/components/flights/flight-deals"

export default function FlightsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary py-12 md:py-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="mb-8 text-center text-primary-foreground">
              <h1 className="mb-4 text-3xl font-bold md:text-5xl text-balance">
                Find Your Perfect Flight
              </h1>
              <p className="mx-auto max-w-2xl text-primary-foreground/80">
                Compare prices from hundreds of airlines and book with confidence
              </p>
            </div>
            <div className="mx-auto max-w-5xl">
              <FlightSearchWidget />
            </div>
          </div>
        </section>

        <PopularDestinations />
        <FlightDeals />
      </main>
      <SiteFooter />
    </div>
  )
}
