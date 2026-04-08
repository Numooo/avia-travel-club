"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Package, Search, ArrowRight } from "lucide-react"

export function CargoTrackingWidget() {
  const [trackingNumber, setTrackingNumber] = useState("")
  const router = useRouter()

  const handleTrack = () => {
    if (trackingNumber) {
      router.push(`/cargo/tracking?id=${trackingNumber}`)
    }
  }

  return (
    <Card className="border-accent/20 bg-gradient-to-br from-accent/5 to-accent/10">
      <CardContent className="p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
            <Package className="h-5 w-5 text-accent-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Track Your Cargo</h3>
            <p className="text-sm text-muted-foreground">Get real-time shipment updates</p>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Enter tracking number"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTrack()}
              className="pl-9"
            />
          </div>
          <Button 
            onClick={handleTrack}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Track
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
