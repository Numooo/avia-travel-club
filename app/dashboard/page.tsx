"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { 
  Plane, 
  Map, 
  Package, 
  User,
  Settings,
  LogOut,
  Bell,
  Download,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  CreditCard,
  Wallet,
  Plus,
  Building2,
  ChevronRight,
  MapPin,
  Calendar,
  Receipt,
  AlertCircle,
  Shield,
  Globe
} from "lucide-react"

// Mock user data
const user = {
  name: "John Doe",
  email: "john@example.com",
  phone: "+996 555 123 456",
  avatar: null,
  memberSince: "Jan 2024",
  tier: "Gold",
  points: 2450,
  nextTier: "Platinum",
  pointsToNextTier: 550,
}

// Mock wallet data
const walletData = {
  balance: 245.50,
  currency: "USD",
  savedCards: [
    { id: 1, type: "visa", last4: "4242", expiry: "12/27", isDefault: true },
    { id: 2, type: "mastercard", last4: "8888", expiry: "03/26", isDefault: false },
  ],
  transactions: [
    { id: 1, type: "credit", amount: 100, description: "Wallet top-up", date: "Apr 5, 2026" },
    { id: 2, type: "debit", amount: -35, description: "Cargo CG-2026-032", date: "Mar 28, 2026" },
    { id: 3, type: "credit", amount: 50, description: "Refund - Tour cancellation", date: "Mar 15, 2026" },
    { id: 4, type: "debit", amount: -598, description: "Flight FL-2026-001", date: "Mar 10, 2026" },
  ]
}

// Mock order data
const flightOrders = [
  {
    id: "FL-2026-001",
    route: "Bishkek → Moscow",
    airline: "Aeroflot",
    flightNo: "SU 7702",
    date: "Apr 15, 2026",
    time: "08:45",
    passengers: 2,
    status: "confirmed",
    price: 598,
    class: "Economy"
  },
  {
    id: "FL-2026-002",
    route: "Moscow → Bishkek",
    airline: "Aeroflot",
    flightNo: "SU 7703",
    date: "Apr 22, 2026",
    time: "14:30",
    passengers: 2,
    status: "confirmed",
    price: 598,
    class: "Economy"
  },
  {
    id: "FL-2025-089",
    route: "Bishkek → Istanbul",
    airline: "Turkish Airlines",
    flightNo: "TK 348",
    date: "Dec 10, 2025",
    time: "06:15",
    passengers: 1,
    status: "completed",
    price: 349,
    class: "Economy"
  },
]

const hotelOrders = [
  {
    id: "HT-2026-015",
    hotel: "Hyatt Regency Bishkek",
    location: "Bishkek, Kyrgyzstan",
    checkIn: "Apr 10, 2026",
    checkOut: "Apr 12, 2026",
    nights: 2,
    rooms: 1,
    status: "confirmed",
    price: 290,
  },
  {
    id: "HT-2025-098",
    hotel: "Sheraton Moscow",
    location: "Moscow, Russia",
    checkIn: "Dec 15, 2025",
    checkOut: "Dec 18, 2025",
    nights: 3,
    rooms: 1,
    status: "completed",
    price: 567,
  },
]

const tourOrders = [
  {
    id: "TR-2026-012",
    tour: "Silk Road Adventure",
    duration: "10 Days",
    startDate: "May 15, 2026",
    travelers: 2,
    status: "pending",
    price: 4998,
  },
  {
    id: "TR-2025-078",
    tour: "Issyk-Kul Lake Retreat",
    duration: "4 Days",
    startDate: "Aug 5, 2025",
    travelers: 4,
    status: "completed",
    price: 3596,
  },
]

const cargoOrders = [
  {
    id: "CG-2026-045",
    route: "Bishkek → Frankfurt",
    date: "Apr 8, 2026",
    weight: "25 kg",
    status: "in-transit",
    price: 87.50,
    tracking: "Departed from Bishkek",
    eta: "Apr 12, 2026",
  },
  {
    id: "CG-2026-032",
    route: "Bishkek → Moscow",
    date: "Mar 28, 2026",
    weight: "10 kg",
    status: "delivered",
    price: 35.00,
    tracking: "Delivered on Mar 30, 2026",
    eta: "Delivered",
  },
  {
    id: "CG-2026-021",
    route: "Bishkek → New York",
    date: "Mar 15, 2026",
    weight: "50 kg",
    status: "delivered",
    price: 175.00,
    tracking: "Delivered on Mar 22, 2026",
    eta: "Delivered",
  },
]

const notifications = [
  { id: 1, type: "flight", message: "Flight FL-2026-001 departs in 7 days", time: "2h ago", read: false },
  { id: 2, type: "cargo", message: "Cargo CG-2026-045 has departed Bishkek", time: "5h ago", read: false },
  { id: 3, type: "promo", message: "Special 20% off on Europe flights!", time: "1d ago", read: true },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "confirmed":
      return <Badge className="bg-primary text-primary-foreground">Confirmed</Badge>
    case "completed":
      return <Badge variant="secondary">Completed</Badge>
    case "pending":
      return <Badge className="bg-accent text-accent-foreground">Pending</Badge>
    case "cancelled":
      return <Badge variant="destructive">Cancelled</Badge>
    case "in-transit":
      return <Badge className="bg-primary text-primary-foreground">In Transit</Badge>
    case "delivered":
      return <Badge variant="secondary">Delivered</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "confirmed":
    case "completed":
    case "delivered":
      return <CheckCircle className="h-4 w-4 text-green-500" />
    case "pending":
    case "in-transit":
      return <Clock className="h-4 w-4 text-accent" />
    case "cancelled":
      return <XCircle className="h-4 w-4 text-destructive" />
    default:
      return null
  }
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-secondary/20">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Plane className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">SkyLogix</span>
          </Link>

          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  {notifications.filter(n => !n.read).length > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] text-accent-foreground">
                      {notifications.filter(n => !n.read).length}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.map((notif) => (
                  <DropdownMenuItem key={notif.id} className="flex flex-col items-start gap-1 p-3">
                    <p className={`text-sm ${notif.read ? "text-muted-foreground" : "font-medium text-foreground"}`}>
                      {notif.message}
                    </p>
                    <span className="text-xs text-muted-foreground">{notif.time}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar || undefined} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline">{user.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setActiveTab("profile")}>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveTab("wallet")}>
                  <Wallet className="mr-2 h-4 w-4" />
                  Wallet
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveTab("settings")}>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back, {user.name.split(" ")[0]}! Manage your bookings and shipments here.
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/flights">
              <Button variant="outline" className="gap-2">
                <Plane className="h-4 w-4" />
                Book Flight
              </Button>
            </Link>
            <Link href="/cargo">
              <Button className="gap-2 bg-accent text-accent-foreground">
                <Package className="h-4 w-4" />
                Ship Cargo
              </Button>
            </Link>
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6 flex h-auto flex-wrap justify-start gap-2 bg-transparent p-0">
            <TabsTrigger value="overview" className="rounded-lg border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Overview
            </TabsTrigger>
            <TabsTrigger value="flights" className="gap-2 rounded-lg border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Plane className="h-4 w-4" />
              Flights
            </TabsTrigger>
            <TabsTrigger value="hotels" className="gap-2 rounded-lg border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Building2 className="h-4 w-4" />
              Hotels
            </TabsTrigger>
            <TabsTrigger value="tours" className="gap-2 rounded-lg border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Map className="h-4 w-4" />
              Tours
            </TabsTrigger>
            <TabsTrigger value="cargo" className="gap-2 rounded-lg border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Package className="h-4 w-4" />
              Cargo
            </TabsTrigger>
            <TabsTrigger value="wallet" className="gap-2 rounded-lg border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Wallet className="h-4 w-4" />
              Wallet
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2 rounded-lg border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2 rounded-lg border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Settings className="h-4 w-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            {/* Quick Stats */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <Card>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Plane className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{flightOrders.length}</p>
                    <p className="text-sm text-muted-foreground">Flights</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{hotelOrders.length}</p>
                    <p className="text-sm text-muted-foreground">Hotels</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <Map className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{tourOrders.length}</p>
                    <p className="text-sm text-muted-foreground">Tours</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{cargoOrders.length}</p>
                    <p className="text-sm text-muted-foreground">Shipments</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-accent/10 to-accent/5">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20">
                    <Wallet className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">${walletData.balance.toFixed(2)}</p>
                    <p className="text-sm text-muted-foreground">Wallet Balance</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Upcoming and Active */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Upcoming Trips */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Upcoming Trips</CardTitle>
                  <CardDescription>Your next scheduled travel</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {flightOrders.filter(o => o.status === "confirmed").slice(0, 2).map((order) => (
                    <div key={order.id} className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Plane className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{order.route}</p>
                          <p className="text-sm text-muted-foreground">{order.date} at {order.time}</p>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  ))}
                  {hotelOrders.filter(o => o.status === "confirmed").slice(0, 1).map((order) => (
                    <div key={order.id} className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Building2 className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{order.hotel}</p>
                          <p className="text-sm text-muted-foreground">Check-in: {order.checkIn}</p>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Active Shipments */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Active Shipments</CardTitle>
                  <CardDescription>Track your cargo in real-time</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cargoOrders.filter(o => o.status === "in-transit").map((order) => (
                    <div key={order.id} className="rounded-lg border p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Truck className="h-4 w-4 text-primary" />
                          <span className="font-semibold text-foreground">{order.id}</span>
                        </div>
                        {getStatusBadge(order.status)}
                      </div>
                      <p className="mb-2 text-sm text-foreground">{order.route}</p>
                      <p className="text-xs text-primary">{order.tracking}</p>
                      <div className="mt-3 flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">ETA: {order.eta}</span>
                        <Link href={`/cargo/tracking?id=${order.id}`} className="text-primary hover:underline">
                          Track
                        </Link>
                      </div>
                    </div>
                  ))}
                  {cargoOrders.filter(o => o.status === "in-transit").length === 0 && (
                    <p className="py-8 text-center text-muted-foreground">No active shipments</p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Loyalty Program */}
            <Card className="mt-6">
              <CardContent className="p-6">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/20">
                      <Shield className="h-7 w-7 text-accent" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold text-foreground">{user.tier} Member</h3>
                        <Badge className="bg-accent text-accent-foreground">{user.points} pts</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {user.pointsToNextTier} points to reach {user.nextTier}
                      </p>
                    </div>
                  </div>
                  <div className="flex-1 md:max-w-xs">
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-muted-foreground">{user.tier}</span>
                      <span className="text-muted-foreground">{user.nextTier}</span>
                    </div>
                    <Progress value={(user.points / (user.points + user.pointsToNextTier)) * 100} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Flights Tab */}
          <TabsContent value="flights">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Flight Bookings</CardTitle>
                <CardDescription>Your past and upcoming flight reservations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {flightOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-col gap-4 rounded-lg border p-4 md:flex-row md:items-center md:justify-between"
                    >
                      <div className="flex items-start gap-4">
                        {getStatusIcon(order.status)}
                        <div>
                          <p className="font-semibold text-foreground">{order.route}</p>
                          <p className="text-sm text-muted-foreground">
                            {order.airline} {order.flightNo} • {order.class}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.date} at {order.time} • {order.passengers} passenger{order.passengers > 1 ? "s" : ""}
                          </p>
                          <p className="text-xs text-muted-foreground">Booking ID: {order.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {getStatusBadge(order.status)}
                        <p className="font-semibold text-foreground">${order.price}</p>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </Button>
                          {order.status === "confirmed" && (
                            <Button variant="outline" size="sm">
                              <Download className="mr-2 h-4 w-4" />
                              E-Ticket
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Hotels Tab */}
          <TabsContent value="hotels">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Hotel Reservations</CardTitle>
                <CardDescription>Your past and upcoming hotel stays</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hotelOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-col gap-4 rounded-lg border p-4 md:flex-row md:items-center md:justify-between"
                    >
                      <div className="flex items-start gap-4">
                        {getStatusIcon(order.status)}
                        <div>
                          <p className="font-semibold text-foreground">{order.hotel}</p>
                          <p className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {order.location}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.checkIn} - {order.checkOut} • {order.nights} nights, {order.rooms} room
                          </p>
                          <p className="text-xs text-muted-foreground">Booking ID: {order.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {getStatusBadge(order.status)}
                        <p className="font-semibold text-foreground">${order.price}</p>
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tours Tab */}
          <TabsContent value="tours">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Tour Bookings</CardTitle>
                <CardDescription>Your tour and holiday reservations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tourOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-col gap-4 rounded-lg border p-4 md:flex-row md:items-center md:justify-between"
                    >
                      <div className="flex items-start gap-4">
                        {getStatusIcon(order.status)}
                        <div>
                          <p className="font-semibold text-foreground">{order.tour}</p>
                          <p className="text-sm text-muted-foreground">
                            {order.duration} • Starts {order.startDate}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.travelers} traveler{order.travelers > 1 ? "s" : ""}
                          </p>
                          <p className="text-xs text-muted-foreground">Booking ID: {order.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {getStatusBadge(order.status)}
                        <p className="font-semibold text-foreground">${order.price}</p>
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Cargo Tab */}
          <TabsContent value="cargo">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Cargo Shipments</CardTitle>
                <CardDescription>Track your cargo and view shipping history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cargoOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-col gap-4 rounded-lg border p-4 md:flex-row md:items-center md:justify-between"
                    >
                      <div className="flex items-start gap-4">
                        {getStatusIcon(order.status)}
                        <div>
                          <p className="font-semibold text-foreground">{order.route}</p>
                          <p className="text-sm text-muted-foreground">
                            {order.date} • {order.weight}
                          </p>
                          <p className="text-xs text-muted-foreground">Tracking ID: {order.id}</p>
                          <p className="mt-1 text-xs text-primary">{order.tracking}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {getStatusBadge(order.status)}
                        <p className="font-semibold text-foreground">${order.price.toFixed(2)}</p>
                        <div className="flex gap-2">
                          <Link href={`/cargo/tracking?id=${order.id}`}>
                            <Button variant="outline" size="sm">
                              <Eye className="mr-2 h-4 w-4" />
                              Track
                            </Button>
                          </Link>
                          {order.status === "delivered" && (
                            <Button variant="outline" size="sm">
                              <Download className="mr-2 h-4 w-4" />
                              Receipt
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Wallet Tab */}
          <TabsContent value="wallet">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Balance Card */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-foreground">Wallet Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6 text-center">
                    <p className="text-4xl font-bold text-foreground">${walletData.balance.toFixed(2)}</p>
                    <p className="text-sm text-muted-foreground">{walletData.currency}</p>
                  </div>
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="flex-1 bg-primary text-primary-foreground">
                          <Plus className="mr-2 h-4 w-4" />
                          Top Up
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Top Up Wallet</DialogTitle>
                          <DialogDescription>Add funds to your SkyLogix wallet</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div>
                            <Label htmlFor="amount">Amount (USD)</Label>
                            <Input id="amount" type="number" placeholder="100" />
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {[50, 100, 200, 500].map((amount) => (
                              <Button key={amount} variant="outline" size="sm">
                                ${amount}
                              </Button>
                            ))}
                          </div>
                          <Button className="w-full bg-primary text-primary-foreground">
                            Proceed to Payment
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>

              {/* Saved Cards */}
              <Card className="lg:col-span-2">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-foreground">Payment Methods</CardTitle>
                    <CardDescription>Manage your saved cards</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Card
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {walletData.savedCards.map((card) => (
                      <div key={card.id} className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-4">
                          <CreditCard className="h-8 w-8 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-foreground">
                              {card.type.charAt(0).toUpperCase() + card.type.slice(1)} **** {card.last4}
                            </p>
                            <p className="text-sm text-muted-foreground">Expires {card.expiry}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {card.isDefault && (
                            <Badge variant="secondary">Default</Badge>
                          )}
                          <Button variant="ghost" size="sm">Edit</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Transaction History */}
              <Card className="lg:col-span-3">
                <CardHeader>
                  <CardTitle className="text-foreground">Transaction History</CardTitle>
                  <CardDescription>Recent wallet transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {walletData.transactions.map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                        <div className="flex items-center gap-4">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-full ${tx.type === "credit" ? "bg-green-100" : "bg-red-100"}`}>
                            <Receipt className={`h-5 w-5 ${tx.type === "credit" ? "text-green-600" : "text-red-600"}`} />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{tx.description}</p>
                            <p className="text-sm text-muted-foreground">{tx.date}</p>
                          </div>
                        </div>
                        <p className={`font-semibold ${tx.type === "credit" ? "text-green-600" : "text-red-600"}`}>
                          {tx.type === "credit" ? "+" : ""}{tx.amount < 0 ? `-$${Math.abs(tx.amount)}` : `$${tx.amount}`}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-1">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Avatar className="mx-auto mb-4 h-24 w-24">
                      <AvatarImage src={user.avatar || undefined} />
                      <AvatarFallback className="bg-primary text-2xl text-primary-foreground">
                        {user.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <h2 className="text-xl font-semibold text-foreground">{user.name}</h2>
                    <p className="text-muted-foreground">{user.email}</p>
                    <div className="mt-4">
                      <Badge className="bg-accent text-accent-foreground">{user.tier} Member</Badge>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">Member since {user.memberSince}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-foreground">Personal Information</CardTitle>
                  <CardDescription>Update your personal details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" defaultValue="John" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" defaultValue="Doe" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue={user.email} />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" defaultValue={user.phone} />
                  </div>
                  <Button className="bg-primary text-primary-foreground">Save Changes</Button>
                </CardContent>
              </Card>

              <Card className="lg:col-span-3">
                <CardHeader>
                  <CardTitle className="text-foreground">Passport Details</CardTitle>
                  <CardDescription>Save your passport information for faster booking</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <Label htmlFor="passportNo">Passport Number</Label>
                      <Input id="passportNo" placeholder="Enter passport number" />
                    </div>
                    <div>
                      <Label htmlFor="passportExpiry">Expiry Date</Label>
                      <Input id="passportExpiry" type="date" />
                    </div>
                    <div>
                      <Label htmlFor="nationality">Nationality</Label>
                      <Input id="nationality" placeholder="Country" />
                    </div>
                  </div>
                  <Button variant="outline">Save Passport Details</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Notification Preferences</CardTitle>
                  <CardDescription>Manage how you receive updates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Email Notifications</p>
                      <p className="text-sm text-muted-foreground">Receive booking confirmations via email</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">SMS Alerts</p>
                      <p className="text-sm text-muted-foreground">Get flight and cargo status updates</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Promotional Offers</p>
                      <p className="text-sm text-muted-foreground">Receive special deals and discounts</p>
                    </div>
                    <Switch />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Language & Region</CardTitle>
                  <CardDescription>Set your preferred language and timezone</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Globe className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-foreground">Language</p>
                        <p className="text-sm text-muted-foreground">English</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Change</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-foreground">Timezone</p>
                        <p className="text-sm text-muted-foreground">Asia/Bishkek (UTC+6)</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Change</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Security</CardTitle>
                  <CardDescription>Manage your account security</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Change Password</p>
                      <p className="text-sm text-muted-foreground">Update your account password</p>
                    </div>
                    <Button variant="outline" size="sm">Update</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Two-Factor Authentication</p>
                      <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                    </div>
                    <Switch />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-destructive/20">
                <CardHeader>
                  <CardTitle className="text-destructive">Danger Zone</CardTitle>
                  <CardDescription>Irreversible actions for your account</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Delete Account</p>
                      <p className="text-sm text-muted-foreground">Permanently delete your account and data</p>
                    </div>
                    <Button variant="destructive" size="sm">Delete</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
