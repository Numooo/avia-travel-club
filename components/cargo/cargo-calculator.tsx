"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calculator, Package, ArrowRight } from "lucide-react"

const destinations = [
  { value: "moscow", label: "Moscow, Russia", region: "russia", baseRate: 1.0 },
  { value: "stpetersburg", label: "St. Petersburg, Russia", region: "russia", baseRate: 1.2 },
  { value: "frankfurt", label: "Frankfurt, Germany", region: "europe", baseRate: 1.5 },
  { value: "paris", label: "Paris, France", region: "europe", baseRate: 1.6 },
  { value: "london", label: "London, UK", region: "europe", baseRate: 1.7 },
  { value: "amsterdam", label: "Amsterdam, Netherlands", region: "europe", baseRate: 1.55 },
  { value: "newyork", label: "New York, USA", region: "americas", baseRate: 2.5 },
  { value: "losangeles", label: "Los Angeles, USA", region: "americas", baseRate: 2.7 },
  { value: "miami", label: "Miami, USA", region: "americas", baseRate: 2.6 },
  { value: "toronto", label: "Toronto, Canada", region: "americas", baseRate: 2.4 },
]

const cargoTypes = [
  { value: "general", label: "General Cargo", multiplier: 1.0 },
  { value: "documents", label: "Documents", multiplier: 0.8 },
  { value: "fragile", label: "Fragile Items", multiplier: 1.3 },
  { value: "perishable", label: "Perishable Goods", multiplier: 1.5 },
  { value: "hazardous", label: "Hazardous Materials", multiplier: 2.0 },
]

export function CargoCalculator() {
  const [destination, setDestination] = useState("")
  const [weight, setWeight] = useState("")
  const [length, setLength] = useState("")
  const [width, setWidth] = useState("")
  const [height, setHeight] = useState("")
  const [cargoType, setCargoType] = useState("general")

  const estimate = useMemo(() => {
    const dest = destinations.find((d) => d.value === destination)
    const type = cargoTypes.find((t) => t.value === cargoType)
    
    if (!dest || !weight || parseFloat(weight) <= 0) return null

    const actualWeight = parseFloat(weight)
    
    // Calculate volumetric weight (L x W x H / 5000 for air cargo)
    let volumetricWeight = 0
    if (length && width && height) {
      volumetricWeight = (parseFloat(length) * parseFloat(width) * parseFloat(height)) / 5000
    }

    // Use the greater of actual or volumetric weight
    const chargeableWeight = Math.max(actualWeight, volumetricWeight)
    
    // Calculate base price
    const basePrice = chargeableWeight * dest.baseRate * (type?.multiplier || 1)
    
    // Add handling fee
    const handlingFee = chargeableWeight < 10 ? 25 : chargeableWeight < 50 ? 35 : 50
    
    // Total estimate
    const total = basePrice + handlingFee

    return {
      chargeableWeight: chargeableWeight.toFixed(1),
      basePrice: basePrice.toFixed(2),
      handlingFee: handlingFee.toFixed(2),
      total: total.toFixed(2),
      region: dest.region,
    }
  }, [destination, weight, length, width, height, cargoType])

  return (
    <Card className="shadow-xl">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Calculator className="h-5 w-5 text-primary" />
          Cargo Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Destination */}
        <div>
          <Label htmlFor="destination" className="text-foreground">Destination</Label>
          <Select value={destination} onValueChange={setDestination}>
            <SelectTrigger id="destination">
              <SelectValue placeholder="Select destination" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="moscow" className="font-semibold text-accent">
                Moscow, Russia - from $1/kg
              </SelectItem>
              <SelectItem value="stpetersburg">St. Petersburg, Russia</SelectItem>
              <SelectItem value="frankfurt" className="font-semibold text-accent">
                Frankfurt, Germany - from $1.5/kg
              </SelectItem>
              <SelectItem value="paris">Paris, France</SelectItem>
              <SelectItem value="london">London, UK</SelectItem>
              <SelectItem value="amsterdam">Amsterdam, Netherlands</SelectItem>
              <SelectItem value="newyork" className="font-semibold text-accent">
                New York, USA - from $2.5/kg
              </SelectItem>
              <SelectItem value="losangeles">Los Angeles, USA</SelectItem>
              <SelectItem value="miami">Miami, USA</SelectItem>
              <SelectItem value="toronto">Toronto, Canada</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Weight */}
        <div>
          <Label htmlFor="weight" className="text-foreground">Weight (kg)</Label>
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

        {/* Dimensions */}
        <div>
          <Label className="text-foreground">Dimensions (cm) - Optional</Label>
          <div className="mt-1 grid grid-cols-3 gap-2">
            <Input
              type="number"
              placeholder="Length"
              value={length}
              onChange={(e) => setLength(e.target.value)}
              min="0"
            />
            <Input
              type="number"
              placeholder="Width"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              min="0"
            />
            <Input
              type="number"
              placeholder="Height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              min="0"
            />
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            For volumetric weight calculation
          </p>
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
        </div>

        {/* Estimate Result */}
        {estimate && (
          <div className="rounded-lg bg-secondary p-4">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Chargeable Weight:</span>
              <span className="font-medium text-foreground">{estimate.chargeableWeight} kg</span>
            </div>
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Shipping Cost:</span>
              <span className="font-medium text-foreground">${estimate.basePrice}</span>
            </div>
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Handling Fee:</span>
              <span className="font-medium text-foreground">${estimate.handlingFee}</span>
            </div>
            <div className="border-t pt-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">Estimated Total:</span>
                <span className="text-2xl font-bold text-accent">${estimate.total}</span>
              </div>
            </div>
          </div>
        )}

        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          <Package className="mr-2 h-4 w-4" />
          Request Shipping Quote
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          * Estimates are approximate. Final pricing may vary based on actual cargo inspection.
        </p>
      </CardContent>
    </Card>
  )
}
