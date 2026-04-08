"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { 
  Plane, 
  CalendarIcon, 
  Users, 
  ArrowRightLeft,
  Search
} from "lucide-react"

export function FlightSearchWidget() {
  const router = useRouter()
  const [tripType, setTripType] = useState("roundtrip")
  const [origin, setOrigin] = useState("")
  const [destination, setDestination] = useState("")
  const [departDate, setDepartDate] = useState<Date>()
  const [returnDate, setReturnDate] = useState<Date>()
  const [passengers, setPassengers] = useState("1")
  const [cabinClass, setCabinClass] = useState("economy")

  const handleSearch = () => {
    const params = new URLSearchParams({
      origin,
      destination,
      departDate: departDate?.toISOString() || "",
      returnDate: returnDate?.toISOString() || "",
      passengers,
      cabinClass,
      tripType,
    })
    router.push(`/flights/search?${params.toString()}`)
  }

  return (
    <div className="w-full rounded-xl bg-card p-4 shadow-lg md:p-6">
      {/* Trip Type Tabs */}
      <div className="mb-4 flex gap-4">
        {["roundtrip", "oneway", "multicity"].map((type) => (
          <button
            key={type}
            onClick={() => setTripType(type)}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-full transition-colors",
              tripType === type
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {type === "roundtrip" ? "Round Trip" : type === "oneway" ? "One Way" : "Multi-City"}
          </button>
        ))}
      </div>

      {/* Search Form */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {/* Origin */}
        <div className="relative lg:col-span-1">
          <Label htmlFor="origin" className="text-xs text-muted-foreground">From</Label>
          <div className="relative">
            <Plane className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="origin"
              placeholder="City or Airport"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Swap Button */}
        <div className="hidden lg:flex lg:items-end lg:justify-center lg:col-span-auto">
          <Button
            variant="ghost"
            size="icon"
            className="mb-1 rounded-full"
            onClick={() => {
              const temp = origin
              setOrigin(destination)
              setDestination(temp)
            }}
          >
            <ArrowRightLeft className="h-4 w-4" />
          </Button>
        </div>

        {/* Destination */}
        <div className="lg:col-span-1">
          <Label htmlFor="destination" className="text-xs text-muted-foreground">To</Label>
          <div className="relative">
            <Plane className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-muted-foreground" />
            <Input
              id="destination"
              placeholder="City or Airport"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Departure Date */}
        <div className="lg:col-span-1">
          <Label className="text-xs text-muted-foreground">Departure</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !departDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {departDate ? format(departDate, "MMM d, yyyy") : "Select date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={departDate}
                onSelect={setDepartDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Return Date */}
        {tripType === "roundtrip" && (
          <div className="lg:col-span-1">
            <Label className="text-xs text-muted-foreground">Return</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !returnDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {returnDate ? format(returnDate, "MMM d, yyyy") : "Select date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={returnDate}
                  onSelect={setReturnDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        )}

        {/* Passengers & Class */}
        <div className={cn(
          "grid grid-cols-2 gap-2",
          tripType === "roundtrip" ? "lg:col-span-1" : "lg:col-span-2"
        )}>
          <div>
            <Label className="text-xs text-muted-foreground">Passengers</Label>
            <Select value={passengers} onValueChange={setPassengers}>
              <SelectTrigger>
                <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <SelectItem key={num} value={num.toString()}>
                    {num} {num === 1 ? "Passenger" : "Passengers"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Class</Label>
            <Select value={cabinClass} onValueChange={setCabinClass}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="economy">Economy</SelectItem>
                <SelectItem value="premium">Premium Economy</SelectItem>
                <SelectItem value="business">Business</SelectItem>
                <SelectItem value="first">First Class</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Search Button */}
      <div className="mt-4 flex justify-end">
        <Button 
          onClick={handleSearch}
          size="lg"
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90 md:w-auto"
        >
          <Search className="mr-2 h-4 w-4" />
          Search Flights
        </Button>
      </div>
    </div>
  )
}
