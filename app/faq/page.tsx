import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqCategories = [
  {
    category: "Flights",
    questions: [
      {
        q: "How do I change or cancel my flight booking?",
        a: "You can manage your booking through your Dashboard. Go to My Bookings, select the flight, and choose 'Modify' or 'Cancel'. Cancellation fees may apply depending on the fare rules."
      },
      {
        q: "What is the baggage allowance?",
        a: "Baggage allowance varies by airline and fare class. Economy typically includes 23kg checked baggage and 7kg hand luggage. Check your booking confirmation for specific details."
      },
      {
        q: "Can I select my seat in advance?",
        a: "Yes, seat selection is available for most flights. You can select seats during booking or later through your Dashboard. Some seats may have an additional fee."
      },
    ]
  },
  {
    category: "Hotels",
    questions: [
      {
        q: "What is the check-in/check-out time?",
        a: "Standard check-in is 14:00 and check-out is 12:00, but this varies by hotel. Contact the hotel directly for early check-in or late check-out requests."
      },
      {
        q: "Can I request a specific room type?",
        a: "Room preferences can be noted during booking. While we pass these requests to hotels, they are subject to availability and cannot be guaranteed."
      },
    ]
  },
  {
    category: "Cargo & Shipping",
    questions: [
      {
        q: "What is the difference between actual and volumetric weight?",
        a: "Actual weight is the physical weight of your cargo. Volumetric weight is calculated using dimensions (L x W x H / 5000 for air freight). We charge based on whichever is higher."
      },
      {
        q: "What items are prohibited for shipping?",
        a: "Prohibited items include explosives, flammable materials, drugs, weapons, and perishable goods without proper packaging. Hazardous materials require special certification."
      },
      {
        q: "How do I track my shipment?",
        a: "Use the Track Shipment feature on our homepage or go to Cargo > Tracking. Enter your tracking number (format: CG-YYYY-XXX) to see real-time status updates."
      },
      {
        q: "What are your cargo rates?",
        a: "Rates start from $1/kg to Russia, $1.5/kg to Europe, and $2.5/kg to the Americas. Final pricing depends on weight, dimensions, cargo type, and destination."
      },
    ]
  },
  {
    category: "Payments & Refunds",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept Visa, Mastercard, American Express, Apple Pay, Google Pay, bank transfers, and SkyLogix Wallet. Local payment options may be available in certain regions."
      },
      {
        q: "How long do refunds take?",
        a: "Refunds are typically processed within 5-7 business days. The time it takes to appear in your account depends on your payment provider (usually 3-10 additional days)."
      },
      {
        q: "Is my payment information secure?",
        a: "Yes, we use SSL encryption and are PCI DSS compliant. Your payment details are never stored on our servers and are processed through secure payment gateways."
      },
    ]
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
        <div className="mb-8 text-center">
          <Badge className="mb-4 bg-primary text-primary-foreground">FAQ</Badge>
          <h1 className="mb-4 text-3xl font-bold text-foreground">Frequently Asked Questions</h1>
          <p className="text-muted-foreground">
            Find answers to common questions about our services
          </p>
        </div>

        <div className="space-y-8">
          {faqCategories.map((category) => (
            <div key={category.category}>
              <h2 className="mb-4 text-xl font-semibold text-foreground">{category.category}</h2>
              <Accordion type="single" collapsible className="w-full">
                {category.questions.map((item, i) => (
                  <AccordionItem key={i} value={`${category.category}-${i}`}>
                    <AccordionTrigger className="text-left text-foreground">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
