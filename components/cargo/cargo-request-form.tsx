"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Send, Phone, Mail, MapPin } from "lucide-react"

export function CargoRequestForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    origin: "Bishkek",
    destination: "",
    cargoType: "",
    weight: "",
    description: "",
    urgentDelivery: false,
    insurance: false,
    pickupService: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
              Request a Shipping Quote
            </h2>
            <p className="mb-8 text-muted-foreground leading-relaxed">
              Fill out the form and our team will get back to you with a detailed quote 
              within 24 hours. For urgent inquiries, contact us directly.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Phone</h3>
                  <p className="text-muted-foreground">+996 312 123 456</p>
                  <p className="text-sm text-muted-foreground">Mon-Fri, 9am-6pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Email</h3>
                  <p className="text-muted-foreground">cargo@skylogix.com</p>
                  <p className="text-sm text-muted-foreground">We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Office</h3>
                  <p className="text-muted-foreground">123 Aviation Street</p>
                  <p className="text-sm text-muted-foreground">Bishkek, Kyrgyzstan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Cargo Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="origin">Origin</Label>
                    <Input
                      id="origin"
                      value={formData.origin}
                      onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                      disabled
                    />
                  </div>
                  <div>
                    <Label htmlFor="destination">Destination *</Label>
                    <Select
                      value={formData.destination}
                      onValueChange={(value) => setFormData({ ...formData, destination: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select destination" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="moscow">Moscow, Russia</SelectItem>
                        <SelectItem value="stpetersburg">St. Petersburg, Russia</SelectItem>
                        <SelectItem value="frankfurt">Frankfurt, Germany</SelectItem>
                        <SelectItem value="paris">Paris, France</SelectItem>
                        <SelectItem value="london">London, UK</SelectItem>
                        <SelectItem value="newyork">New York, USA</SelectItem>
                        <SelectItem value="losangeles">Los Angeles, USA</SelectItem>
                        <SelectItem value="other">Other (specify in description)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="cargoType">Cargo Type *</Label>
                    <Select
                      value={formData.cargoType}
                      onValueChange={(value) => setFormData({ ...formData, cargoType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="documents">Documents</SelectItem>
                        <SelectItem value="general">General Cargo</SelectItem>
                        <SelectItem value="fragile">Fragile Items</SelectItem>
                        <SelectItem value="perishable">Perishable Goods</SelectItem>
                        <SelectItem value="oversized">Oversized Cargo</SelectItem>
                        <SelectItem value="hazardous">Hazardous Materials</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="weight">Estimated Weight (kg) *</Label>
                    <Input
                      id="weight"
                      type="number"
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                      required
                      min="0"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Cargo Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Please describe your cargo, including dimensions and any special requirements..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                  />
                </div>

                <div className="space-y-3">
                  <Label>Additional Services</Label>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="urgentDelivery"
                      checked={formData.urgentDelivery}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, urgentDelivery: checked as boolean })
                      }
                    />
                    <label htmlFor="urgentDelivery" className="text-sm text-foreground cursor-pointer">
                      Urgent/Express Delivery
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="insurance"
                      checked={formData.insurance}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, insurance: checked as boolean })
                      }
                    />
                    <label htmlFor="insurance" className="text-sm text-foreground cursor-pointer">
                      Cargo Insurance
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="pickupService"
                      checked={formData.pickupService}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, pickupService: checked as boolean })
                      }
                    />
                    <label htmlFor="pickupService" className="text-sm text-foreground cursor-pointer">
                      Pickup Service Required
                    </label>
                  </div>
                </div>

                <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
                  <Send className="mr-2 h-4 w-4" />
                  Submit Quote Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
