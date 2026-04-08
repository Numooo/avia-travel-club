import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { HeroSection } from "@/components/home/hero-section"
import { CargoPromoSection } from "@/components/cargo/cargo-promo-section"
import { ToursPreviewSection } from "@/components/tours/tours-preview-section"
import { WhyChooseUsSection } from "@/components/home/why-choose-us-section"
import { StatsSection } from "@/components/home/stats-section"
import { CargoTrackingWidget } from "@/components/cargo/cargo-tracking-widget"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        {/* Tracking Widget Section */}
        <section className="bg-background py-8">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <CargoTrackingWidget />
              </div>
              <div className="flex flex-col justify-center lg:col-span-2">
                <h2 className="mb-2 text-2xl font-bold text-foreground">Ship with Confidence</h2>
                <p className="text-muted-foreground">
                  Real-time tracking for all your shipments. From pickup to delivery, know exactly where your cargo is at every step.
                </p>
              </div>
            </div>
          </div>
        </section>
        <CargoPromoSection />
        <ToursPreviewSection />
        <WhyChooseUsSection />
        <StatsSection />
      </main>
      <SiteFooter />
    </div>
  )
}
