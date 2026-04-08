"use client"

import { useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Plane,
  CreditCard,
  Wallet,
  Shield,
  Lock,
  ChevronLeft,
  Check,
  AlertCircle,
  Apple,
  Building2,
  MapPin,
  Calendar,
  Users,
  Clock
} from "lucide-react"

// Mock booking data based on type
const mockBookings = {
  flight: {
    type: "Flight",
    icon: Plane,
    title: "Bishkek → Moscow",
    subtitle: "Aeroflot SU 7702 • Economy Class",
    details: [
      { label: "Date", value: "Apr 15, 2026" },
      { label: "Time", value: "08:45 - 13:30" },
      { label: "Passengers", value: "2 Adults" },
      { label: "Baggage", value: "2 x 23kg included" },
    ],
    price: 598,
    taxes: 52,
    serviceFee: 15,
  },
  hotel: {
    type: "Hotel",
    icon: Building2,
    title: "Hyatt Regency Bishkek",
    subtitle: "Superior Room • 2 Nights",
    details: [
      { label: "Check-in", value: "Apr 10, 2026" },
      { label: "Check-out", value: "Apr 12, 2026" },
      { label: "Guests", value: "2 Adults" },
      { label: "Room Type", value: "1 King Bed" },
    ],
    price: 290,
    taxes: 35,
    serviceFee: 10,
  },
  cargo: {
    type: "Cargo",
    icon: Plane,
    title: "Bishkek → Frankfurt",
    subtitle: "Air Freight • General Cargo",
    details: [
      { label: "Weight", value: "25 kg" },
      { label: "Dimensions", value: "60x40x40 cm" },
      { label: "Service", value: "Standard (3-5 days)" },
      { label: "Insurance", value: "Basic Coverage" },
    ],
    price: 87.50,
    taxes: 8.75,
    serviceFee: 5,
  },
}

const paymentMethods = [
  { id: "card", label: "Credit/Debit Card", icon: CreditCard, description: "Visa, Mastercard, American Express" },
  { id: "wallet", label: "SkyLogix Wallet", icon: Wallet, description: "Pay from your wallet balance ($245.50)" },
  { id: "apple", label: "Apple Pay", icon: Apple, description: "Fast and secure payment" },
  { id: "bank", label: "Bank Transfer", icon: Building2, description: "Direct bank transfer" },
]

export default function CheckoutPage() {
  const searchParams = useSearchParams()
  const bookingType = (searchParams.get("type") as "flight" | "hotel" | "cargo") || "flight"
  const booking = mockBookings[bookingType]
  
  const [step, setStep] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [isProcessing, setIsProcessing] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  
  // Form states
  const [cardNumber, setCardNumber] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCvc, setCardCvc] = useState("")
  const [cardName, setCardName] = useState("")
  const [saveCard, setSaveCard] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)

  const total = booking.price + booking.taxes + booking.serviceFee

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(" ")
    } else {
      return value
    }
  }

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    if (v.length >= 2) {
      return v.slice(0, 2) + "/" + v.slice(2, 4)
    }
    return v
  }

  const handlePayment = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setIsComplete(true)
  }

  if (isComplete) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main className="mx-auto max-w-2xl px-4 py-16 lg:px-8">
          <Card className="text-center">
            <CardContent className="py-12">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                <Check className="h-10 w-10 text-green-600" />
              </div>
              <h1 className="mb-2 text-2xl font-bold text-foreground">Payment Successful!</h1>
              <p className="mb-6 text-muted-foreground">
                Your booking has been confirmed. A confirmation email has been sent to your registered email address.
              </p>
              <div className="mb-8 rounded-lg bg-secondary p-4">
                <p className="text-sm text-muted-foreground">Booking Reference</p>
                <p className="text-2xl font-bold text-foreground">
                  {bookingType === "flight" ? "FL" : bookingType === "hotel" ? "HT" : "CG"}-2026-{Math.floor(Math.random() * 1000).toString().padStart(3, "0")}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link href="/dashboard">
                  <Button className="w-full bg-primary text-primary-foreground sm:w-auto">
                    View My Bookings
                  </Button>
                </Link>
                <Link href="/">
                  <Button variant="outline" className="w-full sm:w-auto">
                    Return Home
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
        <SiteFooter />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
        {/* Back Button */}
        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ChevronLeft className="h-4 w-4" />
          Back to search
        </Link>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            <div className={`flex items-center gap-2 ${step >= 1 ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                1
              </div>
              <span className="hidden font-medium sm:inline">Review</span>
            </div>
            <div className={`h-px w-16 ${step >= 2 ? "bg-primary" : "bg-muted"}`} />
            <div className={`flex items-center gap-2 ${step >= 2 ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                2
              </div>
              <span className="hidden font-medium sm:inline">Payment</span>
            </div>
            <div className={`h-px w-16 ${step >= 3 ? "bg-primary" : "bg-muted"}`} />
            <div className={`flex items-center gap-2 ${step >= 3 ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 3 ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                3
              </div>
              <span className="hidden font-medium sm:inline">Confirmation</span>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Review Your Booking</CardTitle>
                  <CardDescription>Please verify all details before proceeding to payment</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Booking Details */}
                  <div className="rounded-lg border p-4">
                    <div className="mb-4 flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <booking.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <Badge className="mb-2">{booking.type}</Badge>
                        <h3 className="text-lg font-semibold text-foreground">{booking.title}</h3>
                        <p className="text-muted-foreground">{booking.subtitle}</p>
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {booking.details.map((detail, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{detail.label}:</span>
                          <span className="text-sm font-medium text-foreground">{detail.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Traveler Info (for flights) */}
                  {bookingType === "flight" && (
                    <div>
                      <h4 className="mb-4 font-semibold text-foreground">Traveler Information</h4>
                      <div className="space-y-4">
                        <div className="grid gap-4 rounded-lg border p-4 sm:grid-cols-2">
                          <div>
                            <Label htmlFor="firstName1">First Name</Label>
                            <Input id="firstName1" placeholder="As on passport" />
                          </div>
                          <div>
                            <Label htmlFor="lastName1">Last Name</Label>
                            <Input id="lastName1" placeholder="As on passport" />
                          </div>
                          <div>
                            <Label htmlFor="dob1">Date of Birth</Label>
                            <Input id="dob1" type="date" />
                          </div>
                          <div>
                            <Label htmlFor="passport1">Passport Number</Label>
                            <Input id="passport1" placeholder="Passport number" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Contact Info */}
                  <div>
                    <h4 className="mb-4 font-semibold text-foreground">Contact Information</h4>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="your@email.com" />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" placeholder="+996 XXX XXX XXX" />
                      </div>
                    </div>
                  </div>

                  <Button onClick={() => setStep(2)} className="w-full bg-primary text-primary-foreground">
                    Continue to Payment
                  </Button>
                </CardContent>
              </Card>
            )}

            {step === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-foreground">Payment Method</CardTitle>
                  <CardDescription>Choose how you want to pay for your booking</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Payment Method Selection */}
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div key={method.id} className="flex items-center space-x-3">
                        <RadioGroupItem value={method.id} id={method.id} />
                        <Label htmlFor={method.id} className="flex flex-1 cursor-pointer items-center justify-between rounded-lg border p-4 hover:bg-secondary/50">
                          <div className="flex items-center gap-3">
                            <method.icon className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium text-foreground">{method.label}</p>
                              <p className="text-sm text-muted-foreground">{method.description}</p>
                            </div>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>

                  {/* Card Details Form */}
                  {paymentMethod === "card" && (
                    <div className="space-y-4 rounded-lg border p-4">
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <div className="relative">
                          <Input
                            id="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                            maxLength={19}
                          />
                          <CreditCard className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="cardExpiry">Expiry Date</Label>
                          <Input
                            id="cardExpiry"
                            placeholder="MM/YY"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                            maxLength={5}
                          />
                        </div>
                        <div>
                          <Label htmlFor="cardCvc">CVC</Label>
                          <Input
                            id="cardCvc"
                            placeholder="123"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                            maxLength={4}
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="cardName">Name on Card</Label>
                        <Input
                          id="cardName"
                          placeholder="JOHN DOE"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value.toUpperCase())}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox id="saveCard" checked={saveCard} onCheckedChange={(c) => setSaveCard(!!c)} />
                        <Label htmlFor="saveCard" className="text-sm text-muted-foreground cursor-pointer">
                          Save card for future payments
                        </Label>
                      </div>
                    </div>
                  )}

                  {/* Wallet Payment */}
                  {paymentMethod === "wallet" && (
                    <div className="rounded-lg border border-accent/20 bg-accent/5 p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Wallet className="h-6 w-6 text-accent" />
                          <div>
                            <p className="font-medium text-foreground">SkyLogix Wallet</p>
                            <p className="text-sm text-muted-foreground">Available Balance: $245.50</p>
                          </div>
                        </div>
                        {total > 245.50 && (
                          <Badge variant="destructive">Insufficient Balance</Badge>
                        )}
                      </div>
                      {total > 245.50 && (
                        <p className="mt-3 text-sm text-destructive">
                          Your wallet balance is insufficient. Please top up or choose another payment method.
                        </p>
                      )}
                    </div>
                  )}

                  {/* Billing Address */}
                  <div>
                    <h4 className="mb-4 font-semibold text-foreground">Billing Address</h4>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="country">Country</Label>
                        <Select defaultValue="kg">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="kg">Kyrgyzstan</SelectItem>
                            <SelectItem value="kz">Kazakhstan</SelectItem>
                            <SelectItem value="ru">Russia</SelectItem>
                            <SelectItem value="uz">Uzbekistan</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="address">Address</Label>
                        <Input id="address" placeholder="Street address" />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input id="city" placeholder="City" />
                        </div>
                        <div>
                          <Label htmlFor="postal">Postal Code</Label>
                          <Input id="postal" placeholder="720000" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="flex items-start gap-2">
                    <Checkbox id="terms" checked={agreeTerms} onCheckedChange={(c) => setAgreeTerms(!!c)} />
                    <Label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                      I agree to the <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                    </Label>
                  </div>

                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                      Back
                    </Button>
                    <Button 
                      onClick={handlePayment} 
                      className="flex-1 bg-accent text-accent-foreground"
                      disabled={!agreeTerms || isProcessing || (paymentMethod === "wallet" && total > 245.50)}
                    >
                      {isProcessing ? (
                        <>Processing...</>
                      ) : (
                        <>
                          <Lock className="mr-2 h-4 w-4" />
                          Pay ${total.toFixed(2)}
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-foreground">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Booking Preview */}
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <booking.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{booking.title}</p>
                    <p className="text-sm text-muted-foreground">{booking.subtitle}</p>
                  </div>
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Base Price</span>
                    <span className="text-foreground">${booking.price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Taxes & Fees</span>
                    <span className="text-foreground">${booking.taxes.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Service Fee</span>
                    <span className="text-foreground">${booking.serviceFee.toFixed(2)}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-foreground">Total</span>
                  <span className="text-lg font-bold text-accent">${total.toFixed(2)}</span>
                </div>

                {/* Security Badges */}
                <div className="rounded-lg bg-secondary p-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Shield className="h-4 w-4 text-primary" />
                    <span>Secure SSL Encryption</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Lock className="h-4 w-4 text-primary" />
                    <span>PCI DSS Compliant</span>
                  </div>
                </div>

                {/* Help */}
                <div className="text-center text-sm text-muted-foreground">
                  Need help? <Link href="/help" className="text-primary hover:underline">Contact Support</Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
