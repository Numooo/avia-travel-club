"use client"

import { useState } from "react"
import { FlightSearchWidget } from "@/components/search/flight-search-widget"
import { Plane, Map, Package, Building2 } from "lucide-react"
import { cn } from "@/lib/utils"

const tabs = [
  { id: "flights", label: "Flights", icon: Plane },
  { id: "hotels", label: "Hotels", icon: Building2 },
  { id: "tours", label: "Tours", icon: Map },
  { id: "cargo", label: "Cargo", icon: Package },
]

export function HeroSection() {
  const [activeTab, setActiveTab] = useState("flights")

  return (
    <section className="relative overflow-hidden bg-secondary/30 pb-12 pt-8 md:pb-20 md:pt-12">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Hero Text */}
        <div className="mb-8 text-center md:mb-12">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
            Your Gateway to <span className="text-primary">Travel</span> & <span className="text-accent">Logistics</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Book flights, explore tours, and ship cargo worldwide. One platform for all your travel and logistics needs.
          </p>
        </div>

        {/* Search Tabs */}
        <div className="mx-auto max-w-4xl">
          {/* Tab Buttons */}
          <div className="mb-4 flex justify-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 rounded-t-lg px-6 py-3 text-sm font-medium transition-all",
                  activeTab === tab.id
                    ? "bg-card text-primary shadow-sm"
                    : "bg-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="rounded-xl">
            {activeTab === "flights" && <FlightSearchWidget />}
            {activeTab === "hotels" && <HotelsSearchWidget />}
            {activeTab === "tours" && <ToursSearchWidget />}
            {activeTab === "cargo" && <CargoQuickQuote />}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <svg className="h-4 w-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span>Best Price Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <svg className="h-4 w-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <span>24/7 Customer Support</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <svg className="h-4 w-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
              </svg>
            </div>
            <span>Secure Booking</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// Hotels Search Widget
function HotelsSearchWidget() {
  return (
    <div className="w-full rounded-xl bg-card p-4 shadow-lg md:p-6">
      <div className="grid gap-4 md:grid-cols-5">
        <div className="md:col-span-1">
          <label className="mb-1 block text-xs text-muted-foreground">Destination</label>
          <input
            type="text"
            placeholder="City or hotel name"
            className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="md:col-span-1">
          <label className="mb-1 block text-xs text-muted-foreground">Check-in</label>
          <input
            type="date"
            className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="md:col-span-1">
          <label className="mb-1 block text-xs text-muted-foreground">Check-out</label>
          <input
            type="date"
            className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="md:col-span-1">
          <label className="mb-1 block text-xs text-muted-foreground">Guests & Rooms</label>
          <select className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
            <option>2 Guests, 1 Room</option>
            <option>1 Guest, 1 Room</option>
            <option>3 Guests, 1 Room</option>
            <option>4 Guests, 2 Rooms</option>
          </select>
        </div>
        <div className="flex items-end md:col-span-1">
          <a href="/hotels" className="w-full rounded-lg bg-primary px-6 py-2.5 text-center text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
            Search Hotels
          </a>
        </div>
      </div>
    </div>
  )
}

// Tours Search Widget
function ToursSearchWidget() {
  return (
    <div className="w-full rounded-xl bg-card p-4 shadow-lg md:p-6">
      <div className="grid gap-4 md:grid-cols-4">
        <div className="md:col-span-1">
          <label className="mb-1 block text-xs text-muted-foreground">Destination</label>
          <input
            type="text"
            placeholder="Where do you want to go?"
            className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="md:col-span-1">
          <label className="mb-1 block text-xs text-muted-foreground">Travel Date</label>
          <input
            type="date"
            className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="md:col-span-1">
          <label className="mb-1 block text-xs text-muted-foreground">Duration</label>
          <select className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
            <option>Any Duration</option>
            <option>1-3 Days</option>
            <option>4-7 Days</option>
            <option>8-14 Days</option>
            <option>15+ Days</option>
          </select>
        </div>
        <div className="flex items-end md:col-span-1">
          <button className="w-full rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground hover:bg-accent/90 transition-colors">
            Search Tours
          </button>
        </div>
      </div>
    </div>
  )
}

// Cargo Quick Quote
function CargoQuickQuote() {
  return (
    <div className="w-full rounded-xl bg-card p-4 shadow-lg md:p-6">
      <div className="grid gap-4 md:grid-cols-5">
        <div className="md:col-span-1">
          <label className="mb-1 block text-xs text-muted-foreground">From</label>
          <input
            type="text"
            placeholder="Origin"
            defaultValue="Bishkek"
            className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="md:col-span-1">
          <label className="mb-1 block text-xs text-muted-foreground">To</label>
          <select className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
            <option>Moscow, Russia</option>
            <option>Frankfurt, Germany</option>
            <option>Paris, France</option>
            <option>New York, USA</option>
            <option>Los Angeles, USA</option>
          </select>
        </div>
        <div className="md:col-span-1">
          <label className="mb-1 block text-xs text-muted-foreground">Weight (kg)</label>
          <input
            type="number"
            placeholder="Weight"
            className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="md:col-span-1">
          <label className="mb-1 block text-xs text-muted-foreground">Cargo Type</label>
          <select className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
            <option>General Cargo</option>
            <option>Documents</option>
            <option>Fragile</option>
            <option>Perishable</option>
          </select>
        </div>
        <div className="flex items-end md:col-span-1">
          <button className="w-full rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground hover:bg-accent/90 transition-colors">
            Get Quote
          </button>
        </div>
      </div>
    </div>
  )
}
