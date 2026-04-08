import { Card, CardContent } from "@/components/ui/card"
import { 
  FileText, 
  Package, 
  Truck, 
  Shield, 
  Clock, 
  HeadphonesIcon,
  Boxes,
  Warehouse
} from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "Document Shipping",
    description: "Fast and secure delivery of important documents, contracts, and paperwork.",
  },
  {
    icon: Package,
    title: "General Cargo",
    description: "Standard air freight for commercial goods, merchandise, and personal items.",
  },
  {
    icon: Boxes,
    title: "Oversized Cargo",
    description: "Specialized handling for large and heavy shipments requiring special equipment.",
  },
  {
    icon: Shield,
    title: "Fragile Items",
    description: "Extra care packaging and handling for delicate and valuable goods.",
  },
  {
    icon: Clock,
    title: "Express Delivery",
    description: "Time-critical shipments with guaranteed same-day or next-day delivery.",
  },
  {
    icon: Truck,
    title: "Door-to-Door",
    description: "Complete logistics from pickup at origin to delivery at destination.",
  },
  {
    icon: Warehouse,
    title: "Warehousing",
    description: "Secure storage solutions with inventory management capabilities.",
  },
  {
    icon: HeadphonesIcon,
    title: "Customs Clearance",
    description: "Expert handling of customs documentation and regulatory compliance.",
  },
]

export function CargoServices() {
  return (
    <section className="bg-secondary/30 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Our Cargo Services
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Comprehensive air freight solutions tailored to your shipping needs
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="group transition-all hover:shadow-md">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
