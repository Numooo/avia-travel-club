import { 
  Shield, 
  Clock, 
  CreditCard, 
  Headphones,
  Globe,
  Award
} from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Your bookings and shipments are protected with industry-leading security measures and full insurance coverage.",
  },
  {
    icon: Clock,
    title: "Fast Processing",
    description: "Quick booking confirmations and expedited cargo handling to meet your tight deadlines.",
  },
  {
    icon: CreditCard,
    title: "Flexible Payments",
    description: "Multiple payment options including cards, bank transfers, and local payment methods.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our dedicated support team is available around the clock to assist you in multiple languages.",
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Extensive partnerships with airlines and logistics providers spanning across continents.",
  },
  {
    icon: Award,
    title: "Best Rates",
    description: "Competitive pricing on flights, tours, and cargo services with no hidden fees.",
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="py-16 md:py-24 bg-secondary/20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Why Choose SkyLogix?
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            We combine expertise in travel and logistics to deliver exceptional service for all your needs
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl bg-card p-6 shadow-sm transition-all hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
