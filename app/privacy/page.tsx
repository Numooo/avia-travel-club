import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Badge } from "@/components/ui/badge"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
        <Badge className="mb-4 bg-primary text-primary-foreground">Legal</Badge>
        <h1 className="mb-6 text-3xl font-bold text-foreground">Privacy Policy</h1>
        <p className="mb-8 text-muted-foreground">Last updated: April 1, 2026</p>

        <div className="prose prose-slate max-w-none">
          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">1. Information We Collect</h2>
            <p className="mb-4 text-muted-foreground">
              We collect information you provide directly, including name, email, phone number, passport details, and payment information. We also collect usage data and device information automatically.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">2. How We Use Your Information</h2>
            <p className="mb-4 text-muted-foreground">
              We use your information to process bookings, provide customer support, send booking confirmations and updates, improve our services, and comply with legal obligations.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">3. Information Sharing</h2>
            <p className="mb-4 text-muted-foreground">
              We share information with travel partners (airlines, hotels) to fulfill bookings, payment processors, and as required by law. We do not sell your personal information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">4. Data Security</h2>
            <p className="mb-4 text-muted-foreground">
              We implement industry-standard security measures including SSL encryption, secure data storage, and regular security audits to protect your information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">5. Your Rights</h2>
            <p className="mb-4 text-muted-foreground">
              You have the right to access, correct, or delete your personal information. You can update your preferences in your account settings or contact us directly.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">6. Cookies</h2>
            <p className="mb-4 text-muted-foreground">
              We use cookies and similar technologies to improve user experience, analyze site usage, and deliver personalized content. You can control cookies through your browser settings.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">7. Contact</h2>
            <p className="text-muted-foreground">
              For privacy-related inquiries, please contact our Data Protection Officer at privacy@skylogix.com.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
