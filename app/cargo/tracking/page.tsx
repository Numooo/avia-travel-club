"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Package, 
  Search, 
  MapPin, 
  CheckCircle, 
  Circle, 
  Plane, 
  Truck,
  Building2,
  Clock,
  AlertCircle
} from "lucide-react"

// Mock tracking data
const mockTrackingData: Record<string, TrackingInfo> = {
  "CG-2026-045": {
    id: "CG-2026-045",
    status: "in-transit",
    origin: "Bishkek, Kyrgyzstan",
    destination: "Frankfurt, Germany",
    weight: "25 kg",
    service: "Air Freight",
    estimatedDelivery: "Apr 12, 2026",
    shipper: "ABC Trading Co.",
    receiver: "XYZ GmbH",
    events: [
      { date: "Apr 8, 2026", time: "14:30", location: "Bishkek Airport", status: "Departed", description: "Shipment departed from origin", icon: "plane" },
      { date: "Apr 8, 2026", time: "10:15", location: "Bishkek Airport", status: "Cleared", description: "Customs clearance completed", icon: "check" },
      { date: "Apr 8, 2026", time: "08:00", location: "Bishkek Warehouse", status: "Processing", description: "Shipment processed at origin facility", icon: "building" },
      { date: "Apr 7, 2026", time: "16:45", location: "Bishkek", status: "Picked Up", description: "Shipment picked up from shipper", icon: "truck" },
      { date: "Apr 7, 2026", time: "09:00", location: "Online", status: "Created", description: "Shipment booking created", icon: "circle" },
    ]
  },
  "CG-2026-032": {
    id: "CG-2026-032",
    status: "delivered",
    origin: "Bishkek, Kyrgyzstan",
    destination: "Moscow, Russia",
    weight: "10 kg",
    service: "Air Freight",
    estimatedDelivery: "Mar 30, 2026",
    shipper: "Local Exports LLC",
    receiver: "Moscow Imports",
    events: [
      { date: "Mar 30, 2026", time: "11:20", location: "Moscow", status: "Delivered", description: "Shipment delivered to receiver", icon: "check" },
      { date: "Mar 30, 2026", time: "08:00", location: "Moscow", status: "Out for Delivery", description: "Shipment out for final delivery", icon: "truck" },
      { date: "Mar 29, 2026", time: "22:15", location: "Moscow Airport", status: "Arrived", description: "Shipment arrived at destination", icon: "plane" },
      { date: "Mar 28, 2026", time: "18:30", location: "Bishkek Airport", status: "Departed", description: "Shipment departed from origin", icon: "plane" },
      { date: "Mar 28, 2026", time: "14:00", location: "Bishkek", status: "Picked Up", description: "Shipment picked up from shipper", icon: "truck" },
    ]
  },
}

interface TrackingEvent {
  date: string
  time: string
  location: string
  status: string
  description: string
  icon: string
}

interface TrackingInfo {
  id: string
  status: string
  origin: string
  destination: string
  weight: string
  service: string
  estimatedDelivery: string
  shipper: string
  receiver: string
  events: TrackingEvent[]
}

export default function CargoTrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState("")
  const [trackingInfo, setTrackingInfo] = useState<TrackingInfo | null>(null)
  const [error, setError] = useState("")
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = () => {
    setError("")
    setIsSearching(true)
    
    // Simulate API call
    setTimeout(() => {
      const info = mockTrackingData[trackingNumber.toUpperCase()]
      if (info) {
        setTrackingInfo(info)
      } else {
        setError("Tracking number not found. Please check and try again.")
        setTrackingInfo(null)
      }
      setIsSearching(false)
    }, 1000)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered":
        return <Badge className="bg-green-500 text-white">Delivered</Badge>
      case "in-transit":
        return <Badge className="bg-primary text-primary-foreground">In Transit</Badge>
      case "processing":
        return <Badge className="bg-accent text-accent-foreground">Processing</Badge>
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getEventIcon = (iconType: string, isFirst: boolean) => {
    const baseClass = `h-6 w-6 ${isFirst ? "text-primary" : "text-muted-foreground"}`
    switch (iconType) {
      case "plane":
        return <Plane className={baseClass} />
      case "truck":
        return <Truck className={baseClass} />
      case "building":
        return <Building2 className={baseClass} />
      case "check":
        return <CheckCircle className={`${baseClass} ${isFirst ? "text-green-500" : ""}`} />
      default:
        return <Circle className={baseClass} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      {/* Hero */}
      <section className="bg-secondary/30 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Track Your Shipment
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
              Enter your tracking number to get real-time updates on your cargo shipment
            </p>

            {/* Search Box */}
            <Card className="mx-auto max-w-2xl">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <Package className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Enter tracking number (e.g., CG-2026-045)"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                      className="pl-10 text-lg"
                    />
                  </div>
                  <Button 
                    onClick={handleSearch} 
                    className="bg-primary text-primary-foreground"
                    disabled={isSearching || !trackingNumber}
                  >
                    <Search className="mr-2 h-4 w-4" />
                    {isSearching ? "Searching..." : "Track"}
                  </Button>
                </div>
                {error && (
                  <div className="mt-4 flex items-center gap-2 text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm">{error}</span>
                  </div>
                )}
                <p className="mt-4 text-sm text-muted-foreground">
                  Try demo tracking numbers: <button onClick={() => setTrackingNumber("CG-2026-045")} className="text-primary hover:underline">CG-2026-045</button> or <button onClick={() => setTrackingNumber("CG-2026-032")} className="text-primary hover:underline">CG-2026-032</button>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tracking Results */}
      {trackingInfo && (
        <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Shipment Info */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-foreground">Shipment Details</CardTitle>
                    {getStatusBadge(trackingInfo.status)}
                  </div>
                  <CardDescription>Tracking ID: {trackingInfo.id}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-3 w-3 rounded-full bg-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Origin</p>
                      <p className="font-medium text-foreground">{trackingInfo.origin}</p>
                      <p className="text-sm text-muted-foreground">{trackingInfo.shipper}</p>
                    </div>
                  </div>
                  <div className="ml-1.5 h-8 border-l-2 border-dashed border-muted-foreground/30" />
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-3 w-3 rounded-full bg-accent" />
                    <div>
                      <p className="text-xs text-muted-foreground">Destination</p>
                      <p className="font-medium text-foreground">{trackingInfo.destination}</p>
                      <p className="text-sm text-muted-foreground">{trackingInfo.receiver}</p>
                    </div>
                  </div>

                  <hr className="my-4" />

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Service</p>
                      <p className="font-medium text-foreground">{trackingInfo.service}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Weight</p>
                      <p className="font-medium text-foreground">{trackingInfo.weight}</p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-primary/5 p-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Estimated Delivery</p>
                        <p className="font-semibold text-foreground">{trackingInfo.estimatedDelivery}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Tracking Timeline */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Tracking History</CardTitle>
                  <CardDescription>Real-time updates on your shipment</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    {trackingInfo.events.map((event, index) => (
                      <div key={index} className="relative flex gap-4 pb-8 last:pb-0">
                        {/* Timeline Line */}
                        {index !== trackingInfo.events.length - 1 && (
                          <div className="absolute left-3 top-6 h-full w-px bg-border" />
                        )}
                        
                        {/* Icon */}
                        <div className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full ${index === 0 ? "bg-primary/10" : "bg-muted"}`}>
                          {getEventIcon(event.icon, index === 0)}
                        </div>

                        {/* Content */}
                        <div className="flex-1 pt-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className={`font-semibold ${index === 0 ? "text-primary" : "text-foreground"}`}>
                              {event.status}
                            </p>
                            {index === 0 && (
                              <Badge variant="outline" className="text-xs">Latest</Badge>
                            )}
                          </div>
                          <p className="text-sm text-foreground">{event.description}</p>
                          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            <span>{event.location}</span>
                            <span>•</span>
                            <span>{event.date}</span>
                            <span>{event.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      )}

      {/* Help Section */}
      {!trackingInfo && (
        <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="p-6 text-center">
                <Package className="mx-auto mb-4 h-10 w-10 text-primary" />
                <h3 className="mb-2 font-semibold text-foreground">Where is my tracking number?</h3>
                <p className="text-sm text-muted-foreground">
                  Your tracking number was sent to your email when the shipment was created. It starts with CG- followed by the year and a unique ID.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="mx-auto mb-4 h-10 w-10 text-primary" />
                <h3 className="mb-2 font-semibold text-foreground">How often is tracking updated?</h3>
                <p className="text-sm text-muted-foreground">
                  Tracking information is updated in real-time as your shipment moves through each checkpoint.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <AlertCircle className="mx-auto mb-4 h-10 w-10 text-primary" />
                <h3 className="mb-2 font-semibold text-foreground">Need help?</h3>
                <p className="text-sm text-muted-foreground">
                  Contact our customer support at +996 312 123 456 or email support@skylogix.com for assistance.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  )
}
