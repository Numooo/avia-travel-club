import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Badge } from "@/components/ui/badge"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
        <Badge className="mb-4 bg-primary text-primary-foreground">Legal</Badge>
        <h1 className="mb-6 text-3xl font-bold text-foreground">Terms of Service</h1>
        <p className="mb-8 text-muted-foreground">Last updated: April 1, 2026</p>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground">
              By accessing and using SkyLogix services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">2. Services Description</h2>
            <p className="mb-4 text-muted-foreground">
              SkyLogix provides travel booking services including flights, hotels, and tours, as well as cargo and logistics services. All services are subject to availability and additional terms from our partners.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">3. Booking and Payment</h2>
            <p className="mb-4 text-muted-foreground">
              All bookings are subject to confirmation and payment. Prices are displayed in USD unless otherwise specified. Payment must be made in full at the time of booking unless alternative arrangements are agreed upon.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">4. Cancellation and Refunds</h2>
            <p className="mb-4 text-muted-foreground">
              Cancellation policies vary by service type and provider. Refunds are processed according to the specific terms of each booking. Service fees may be non-refundable.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">5. User Responsibilities</h2>
            <p className="mb-4 text-muted-foreground">
              Users are responsible for providing accurate information, maintaining account security, and complying with all applicable travel and shipping regulations.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">6. Cargo Services</h2>
            <p className="mb-4 text-muted-foreground">
              Cargo services are subject to weight, dimension, and content restrictions. Prohibited items include hazardous materials without proper certification, illegal goods, and perishables without temperature-controlled packaging.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">7. Limitation of Liability</h2>
            <p className="mb-4 text-muted-foreground">
              SkyLogix acts as an intermediary between users and service providers. We are not liable for service disruptions, delays, or cancellations caused by third parties, weather, or other force majeure events.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">8. Contact</h2>
            <p className="text-muted-foreground">
              For questions about these terms, please contact us at legal@skylogix.com or through our Help Center.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
