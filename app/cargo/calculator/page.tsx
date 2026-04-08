"use client"

import { useState, useMemo } from "react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Calculator, 
  Package, 
  ArrowRight, 
  Plane,
  Ship,
  Truck,
  Info,
  Clock,
  DollarSign
} from "lucide-react"

const destinations = [
  { value: "moscow", label: "Moscow, Russia", region: "russia", airRate: 1.0, seaRate: 0.3, landRate: 0.5, airDays: "3-5", seaDays: "25-35", landDays: "10-14" },
  { value: "stpetersburg", label: "St. Petersburg, Russia", region: "russia", airRate: 1.2, seaRate: 0.35, landRate: 0.55, airDays: "3-5", seaDays: "28-38", landDays: "12-16" },
  { value: "frankfurt", label: "Frankfurt, Germany", region: "europe", airRate: 1.5, seaRate: 0.45, landRate: 0.8, airDays: "2-4", seaDays: "35-45", landDays: "18-25" },
  { value: "paris", label: "Paris, France", region: "europe", airRate: 1.6, seaRate: 0.5, landRate: 0.85, airDays: "2-4", seaDays: "35-45", landDays: "20-28" },
  { value: "london", label: "London, UK", region: "europe", airRate: 1.7, seaRate: 0.55, landRate: 0.9, airDays: "2-4", seaDays: "38-48", landDays: "22-30" },
  { value: "amsterdam", label: "Amsterdam, Netherlands", region: "europe", airRate: 1.55, seaRate: 0.48, landRate: 0.82, airDays: "2-4", seaDays: "35-45", landDays: "18-25" },
  { value: "newyork", label: "New York, USA", region: "americas", airRate: 2.5, seaRate: 0.7, landRate: null, airDays: "4-6", seaDays: "45-55", landDays: null },
  { value: "losangeles", label: "Los Angeles, USA", region: "americas", airRate: 2.7, seaRate: 0.75, landRate: null, airDays: "5-7", seaDays: "50-60", landDays: null },
  { value: "dubai", label: "Dubai, UAE", region: "middle-east", airRate: 1.8, seaRate: 0.5, landRate: 0.7, airDays: "2-3", seaDays: "20-30", landDays: "15-20" },
  { value: "istanbul", label: "Istanbul, Turkey", region: "middle-east", airRate: 1.4, seaRate: 0.4, landRate: 0.6, airDays: "2-3", seaDays: "25-35", landDays: "12-18" },
]

const cargoTypes = [
  { value: "general", label: "General Cargo", multiplier: 1.0, description: "Standard goods without special requirements" },
  { value: "documents", label: "Documents", multiplier: 0.8, description: "Papers, contracts, documents" },
  { value: "fragile", label: "Fragile Items", multiplier: 1.3, description: "Glass, electronics, delicate items" },
  { value: "perishable", label: "Perishable Goods", multiplier: 1.5, description: "Food, flowers, temperature-sensitive" },
  { value: "hazardous", label: "Hazardous Materials", multiplier: 2.0, description: "Chemicals, batteries (requires certification)" },
  { value: "oversized", label: "Oversized Cargo", multiplier: 1.8, description: "Large items requiring special handling" },
]

export default function CargoCalculatorPage() {
  const [transportMode, setTransportMode] = useState("air")
  const [destination, setDestination] = useState("")
  const [weight, setWeight] = useState("")
  const [length, setLength] = useState("")
  const [width, setWidth] = useState("")
  const [height, setHeight] = useState("")
  const [cargoType, setCargoType] = useState("general")
  const [quantity, setQuantity] = useState("1")

  const estimate = useMemo(() => {
    const dest = destinations.find((d) => d.value === destination)
    const type = cargoTypes.find((t) => t.value === cargoType)
    
    if (!dest || !weight || parseFloat(weight) <= 0) return null

    const actualWeight = parseFloat(weight) * parseInt(quantity)
    
    // Calculate volumetric weight (L x W x H / 5000 for air, /1000 for sea, /3000 for land)
    let volumetricWeight = 0
    if (length && width && height) {
      const divisor = transportMode === "air" ? 5000 : transportMode === "sea" ? 1000 : 3000
      volumetricWeight = (parseFloat(length) * parseFloat(width) * parseFloat(height) * parseInt(quantity)) / divisor
    }

    // Use the greater of actual or volumetric weight
    const chargeableWeight = Math.max(actualWeight, volumetricWeight)
    
    // Get rate based on transport mode
    let rate = 0
    let deliveryTime = ""
    
    if (transportMode === "air") {
      rate = dest.airRate
      deliveryTime = dest.airDays
    } else if (transportMode === "sea") {
      rate = dest.seaRate
      deliveryTime = dest.seaDays
    } else if (transportMode === "land" && dest.landRate) {
      rate = dest.landRate
      deliveryTime = dest.landDays || ""
    }
    
    if (!rate) return null
    
    // Calculate base price
    const basePrice = chargeableWeight * rate * (type?.multiplier || 1)
    
    // Add handling fee based on weight and mode
    let handlingFee = 0
    if (transportMode === "air") {
      handlingFee = chargeableWeight < 10 ? 25 : chargeableWeight < 50 ? 35 : 50
    } else if (transportMode === "sea") {
      handlingFee = chargeableWeight < 100 ? 50 : chargeableWeight < 500 ? 100 : 150
    } else {
      handlingFee = chargeableWeight < 50 ? 30 : chargeableWeight < 200 ? 60 : 100
    }
    
    // Insurance (optional, 2% of declared value estimate)
    const insuranceEstimate = basePrice * 0.02
    
    // Total estimate
    const total = basePrice + handlingFee

    return {
      chargeableWeight: chargeableWeight.toFixed(1),
      volumetricWeight: volumetricWeight.toFixed(1),
      actualWeight: actualWeight.toFixed(1),
      basePrice: basePrice.toFixed(2),
      handlingFee: handlingFee.toFixed(2),
      insuranceEstimate: insuranceEstimate.toFixed(2),
      total: total.toFixed(2),
      deliveryTime,
      region: dest.region,
    }
  }, [destination, weight, length, width, height, cargoType, quantity, transportMode])

  const selectedDest = destinations.find((d) => d.value === destination)

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      {/* Hero */}
      <section className="bg-secondary/30 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 bg-accent text-accent-foreground">Multi-Modal Shipping</Badge>
            <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              Cargo Shipping Calculator
            </h1>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Calculate shipping costs for air, sea, and land freight. Get instant estimates with our competitive rates from Bishkek worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <main className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Calculator Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Calculator className="h-5 w-5 text-primary" />
                  Shipping Calculator
                </CardTitle>
                <CardDescription>Enter your cargo details to get an instant quote</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Transport Mode Tabs */}
                <Tabs value={transportMode} onValueChange={setTransportMode}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="air" className="gap-2">
                      <Plane className="h-4 w-4" />
                      Air Freight
                    </TabsTrigger>
                    <TabsTrigger value="sea" className="gap-2">
                      <Ship className="h-4 w-4" />
                      Sea Freight
                    </TabsTrigger>
                    <TabsTrigger value="land" className="gap-2">
                      <Truck className="h-4 w-4" />
                      Land Transport
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="air" className="mt-4">
                    <div className="rounded-lg bg-primary/5 p-4">
                      <p className="text-sm text-foreground">
                        <strong>Air Freight</strong> - Fastest delivery option. Ideal for urgent shipments, documents, and high-value goods.
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge variant="outline">2-7 Days Delivery</Badge>
                        <Badge variant="outline">Real-time Tracking</Badge>
                        <Badge variant="outline">Temperature Control Available</Badge>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="sea" className="mt-4">
                    <div className="rounded-lg bg-primary/5 p-4">
                      <p className="text-sm text-foreground">
                        <strong>Sea Freight</strong> - Most economical for large shipments. Best for non-urgent bulk cargo.
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge variant="outline">20-60 Days Delivery</Badge>
                        <Badge variant="outline">FCL/LCL Options</Badge>
                        <Badge variant="outline">Best for Heavy Cargo</Badge>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="land" className="mt-4">
                    <div className="rounded-lg bg-primary/5 p-4">
                      <p className="text-sm text-foreground">
                        <strong>Land Transport</strong> - Reliable overland shipping via rail and truck. Available for CIS and European destinations.
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge variant="outline">10-30 Days Delivery</Badge>
                        <Badge variant="outline">Door-to-Door</Badge>
                        <Badge variant="outline">CIS & Europe Only</Badge>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="grid gap-4 md:grid-cols-2">
                  {/* Destination */}
                  <div>
                    <Label htmlFor="destination" className="text-foreground">Destination</Label>
                    <Select value={destination} onValueChange={setDestination}>
                      <SelectTrigger id="destination">
                        <SelectValue placeholder="Select destination" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="" disabled>Select destination</SelectItem>
                        {destinations.map((dest) => {
                          const isAvailable = transportMode === "air" || 
                            (transportMode === "sea" && dest.seaRate) ||
                            (transportMode === "land" && dest.landRate)
                          return (
                            <SelectItem 
                              key={dest.value} 
                              value={dest.value}
                              disabled={!isAvailable}
                            >
                              {dest.label} {!isAvailable && "(Not available)"}
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Cargo Type */}
                  <div>
                    <Label htmlFor="cargoType" className="text-foreground">Cargo Type</Label>
                    <Select value={cargoType} onValueChange={setCargoType}>
                      <SelectTrigger id="cargoType">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {cargoTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {cargoType && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {cargoTypes.find(t => t.value === cargoType)?.description}
                      </p>
                    )}
                  </div>

                  {/* Weight */}
                  <div>
                    <Label htmlFor="weight" className="text-foreground">Weight per package (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      placeholder="Enter weight"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      min="0"
                      step="0.1"
                    />
                  </div>

                  {/* Quantity */}
                  <div>
                    <Label htmlFor="quantity" className="text-foreground">Number of packages</Label>
                    <Input
                      id="quantity"
                      type="number"
                      placeholder="1"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      min="1"
                    />
                  </div>
                </div>

                {/* Dimensions */}
                <div>
                  <Label className="text-foreground">Package Dimensions (cm)</Label>
                  <div className="mt-2 grid grid-cols-3 gap-4">
                    <div>
                      <Input
                        type="number"
                        placeholder="Length"
                        value={length}
                        onChange={(e) => setLength(e.target.value)}
                        min="0"
                      />
                    </div>
                    <div>
                      <Input
                        type="number"
                        placeholder="Width"
                        value={width}
                        onChange={(e) => setWidth(e.target.value)}
                        min="0"
                      />
                    </div>
                    <div>
                      <Input
                        type="number"
                        placeholder="Height"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        min="0"
                      />
                    </div>
                  </div>
                  <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                    <Info className="h-3 w-3" />
                    Dimensions are used to calculate volumetric weight. Chargeable weight is the greater of actual or volumetric weight.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Estimate Result */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-foreground">Your Estimate</CardTitle>
              </CardHeader>
              <CardContent>
                {estimate ? (
                  <div className="space-y-4">
                    {/* Transport Mode Badge */}
                    <Badge className="bg-primary text-primary-foreground">
                      {transportMode === "air" ? "Air Freight" : transportMode === "sea" ? "Sea Freight" : "Land Transport"}
                    </Badge>

                    {/* Route */}
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-medium text-foreground">Bishkek</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-foreground">{selectedDest?.label}</span>
                    </div>

                    {/* Weight Breakdown */}
                    <div className="space-y-2 rounded-lg bg-secondary p-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Actual Weight:</span>
                        <span className="font-medium text-foreground">{estimate.actualWeight} kg</span>
                      </div>
                      {parseFloat(estimate.volumetricWeight) > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Volumetric Weight:</span>
                          <span className="font-medium text-foreground">{estimate.volumetricWeight} kg</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm font-medium">
                        <span className="text-foreground">Chargeable Weight:</span>
                        <span className="text-primary">{estimate.chargeableWeight} kg</span>
                      </div>
                    </div>

                    {/* Cost Breakdown */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping Cost:</span>
                        <span className="text-foreground">${estimate.basePrice}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Handling Fee:</span>
                        <span className="text-foreground">${estimate.handlingFee}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Insurance (optional):</span>
                        <span className="text-foreground">+${estimate.insuranceEstimate}</span>
                      </div>
                    </div>

                    {/* Delivery Time */}
                    <div className="flex items-center gap-2 rounded-lg bg-primary/5 p-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Estimated Delivery</p>
                        <p className="font-semibold text-foreground">{estimate.deliveryTime} days</p>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-foreground">Estimated Total:</span>
                        <div className="text-right">
                          <span className="text-3xl font-bold text-accent">${estimate.total}</span>
                          <p className="text-xs text-muted-foreground">excl. insurance</p>
                        </div>
                      </div>
                    </div>

                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                      <Package className="mr-2 h-4 w-4" />
                      Request Full Quote
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      * Final pricing may vary based on actual cargo inspection and customs requirements.
                    </p>
                  </div>
                ) : (
                  <div className="py-8 text-center">
                    <DollarSign className="mx-auto mb-4 h-12 w-12 text-muted-foreground/30" />
                    <p className="text-muted-foreground">
                      Enter your cargo details to see the estimated shipping cost
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Rate Cards */}
        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-foreground">Current Promotional Rates</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-accent/20 bg-accent/5">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <Badge className="bg-accent text-accent-foreground">Best Deal</Badge>
                  <Plane className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Russia & CIS</h3>
                <p className="text-3xl font-bold text-accent">
                  from $1<span className="text-lg">/kg</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Moscow, St. Petersburg, Almaty, Tashkent
                </p>
                <ul className="mt-4 space-y-1 text-sm text-foreground">
                  <li>Air: 3-5 days</li>
                  <li>Land: 10-16 days</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <Badge variant="secondary">Popular</Badge>
                  <Plane className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Europe</h3>
                <p className="text-3xl font-bold text-primary">
                  from $1.5<span className="text-lg">/kg</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Frankfurt, Paris, London, Amsterdam
                </p>
                <ul className="mt-4 space-y-1 text-sm text-foreground">
                  <li>Air: 2-4 days</li>
                  <li>Sea: 35-45 days</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <Badge variant="secondary">Global</Badge>
                  <Plane className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Americas</h3>
                <p className="text-3xl font-bold text-primary">
                  from $2.5<span className="text-lg">/kg</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  New York, Los Angeles, Miami, Toronto
                </p>
                <ul className="mt-4 space-y-1 text-sm text-foreground">
                  <li>Air: 4-7 days</li>
                  <li>Sea: 45-60 days</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
