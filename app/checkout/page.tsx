"use client"

import { useState, Suspense } from "react"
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
    Apple,
    Building2,
} from "lucide-react"

// --- Константы вынесены за пределы компонентов для оптимизации ---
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

// --- Основной контент страницы (с логикой поиска) ---
function CheckoutContent() {
    const searchParams = useSearchParams()
    const bookingType = (searchParams.get("type") as keyof typeof mockBookings) || "flight"
    const booking = mockBookings[bookingType] || mockBookings.flight

    const [step, setStep] = useState(1)
    const [paymentMethod, setPaymentMethod] = useState("card")
    const [isProcessing, setIsProcessing] = useState(false)
    const [isComplete, setIsComplete] = useState(false)

    const [cardNumber, setCardNumber] = useState("")
    const [cardExpiry, setCardExpiry] = useState("")
    const [cardCvc, setCardCvc] = useState("")
    const [cardName, setCardName] = useState("")
    const [saveCard, setSaveCard] = useState(false)
    const [agreeTerms, setAgreeTerms] = useState(false)

    const total = booking.price + booking.taxes + booking.serviceFee

    const formatCardNumber = (value: string) => {
        const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
        const parts = []
        for (let i = 0, len = v.length; i < len; i += 4) {
            parts.push(v.substring(i, i + 4))
        }
        return parts.length ? parts.join(" ") : value
    }

    const formatExpiry = (value: string) => {
        const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
        if (v.length >= 2) return v.slice(0, 2) + "/" + v.slice(2, 4)
        return v
    }

    const handlePayment = async () => {
        setIsProcessing(true)
        await new Promise((resolve) => setTimeout(resolve, 2000))
        setIsProcessing(false)
        setIsComplete(true)
    }

    if (isComplete) {
        return (
            <main className="mx-auto max-w-2xl px-4 py-16 lg:px-8">
                <Card className="text-center">
                    <CardContent className="py-12">
                        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                            <Check className="h-10 w-10 text-green-600" />
                        </div>
                        <h1 className="mb-2 text-2xl font-bold text-foreground">Payment Successful!</h1>
                        <p className="mb-6 text-muted-foreground">
                            Your booking has been confirmed. A confirmation email has been sent.
                        </p>
                        <div className="mb-8 rounded-lg bg-secondary p-4">
                            <p className="text-sm text-muted-foreground">Booking Reference</p>
                            <p className="text-2xl font-bold text-foreground">
                                {bookingType.slice(0, 2).toUpperCase()}-2026-{Math.floor(Math.random() * 1000).toString().padStart(3, "0")}
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                            <Link href="/dashboard" className="w-full sm:w-auto">
                                <Button className="w-full">View My Bookings</Button>
                            </Link>
                            <Link href="/" className="w-full sm:w-auto">
                                <Button variant="outline" className="w-full">Return Home</Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </main>
        )
    }

    return (
        <main className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
            <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                <ChevronLeft className="h-4 w-4" />
                Back to search
            </Link>

            <div className="mb-8">
                <div className="flex items-center justify-center gap-4">
                    <div className={`flex items-center gap-2 ${step >= 1 ? "text-primary" : "text-muted-foreground"}`}>
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted"}`}>1</div>
                        <span className="hidden font-medium sm:inline">Review</span>
                    </div>
                    <div className={`h-px w-16 ${step >= 2 ? "bg-primary" : "bg-muted"}`} />
                    <div className={`flex items-center gap-2 ${step >= 2 ? "text-primary" : "text-muted-foreground"}`}>
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted"}`}>2</div>
                        <span className="hidden font-medium sm:inline">Payment</span>
                    </div>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    {step === 1 ? (
                        <Card>
                            <CardHeader>
                                <CardTitle>Review Your Booking</CardTitle>
                                <CardDescription>Please verify all details</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="rounded-lg border p-4">
                                    <div className="mb-4 flex items-start gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                            <booking.icon className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <Badge className="mb-2">{booking.type}</Badge>
                                            <h3 className="text-lg font-semibold">{booking.title}</h3>
                                            <p className="text-muted-foreground">{booking.subtitle}</p>
                                        </div>
                                    </div>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {booking.details.map((detail, i) => (
                                            <div key={i} className="flex items-center gap-2">
                                                <span className="text-sm text-muted-foreground">{detail.label}:</span>
                                                <span className="text-sm font-medium">{detail.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {/* Traveler & Contact Info (упрощено для краткости) */}
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input id="email" type="email" placeholder="your@email.com" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <Input id="phone" placeholder="+996 XXX XXX XXX" />
                                    </div>
                                </div>
                                <Button onClick={() => setStep(2)} className="w-full">Continue to Payment</Button>
                            </CardContent>
                        </Card>
                    ) : (
                        <Card>
                            <CardHeader>
                                <CardTitle>Payment Method</CardTitle>
                                <CardDescription>Choose how you want to pay</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                                    {paymentMethods.map((method) => (
                                        <div key={method.id} className="flex items-center space-x-3">
                                            <RadioGroupItem value={method.id} id={method.id} />
                                            <Label htmlFor={method.id} className="flex flex-1 cursor-pointer items-center justify-between rounded-lg border p-4 hover:bg-secondary/50">
                                                <div className="flex items-center gap-3">
                                                    <method.icon className="h-5 w-5 text-muted-foreground" />
                                                    <div>
                                                        <p className="font-medium">{method.label}</p>
                                                        <p className="text-sm text-muted-foreground">{method.description}</p>
                                                    </div>
                                                </div>
                                            </Label>
                                        </div>
                                    ))}
                                </RadioGroup>

                                {paymentMethod === "card" && (
                                    <div className="space-y-4 rounded-lg border p-4">
                                        <div className="grid gap-2">
                                            <Label htmlFor="cardNumber">Card Number</Label>
                                            <div className="relative">
                                                <Input
                                                    id="cardNumber"
                                                    value={cardNumber}
                                                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                                                    maxLength={19}
                                                />
                                                <CreditCard className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                                            </div>
                                        </div>
                                        {/* Expiry & CVC grid */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="grid gap-2">
                                                <Label>Expiry</Label>
                                                <Input placeholder="MM/YY" maxLength={5} value={cardExpiry} onChange={e => setCardExpiry(formatExpiry(e.target.value))} />
                                            </div>
                                            <div className="grid gap-2">
                                                <Label>CVC</Label>
                                                <Input placeholder="123" maxLength={4} value={cardCvc} onChange={e => setCardCvc(e.target.value.replace(/\D/g, ""))} />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-start gap-2">
                                    <Checkbox id="terms" checked={agreeTerms} onCheckedChange={(c) => setAgreeTerms(!!c)} />
                                    <Label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                                        I agree to the Terms and Privacy Policy
                                    </Label>
                                </div>

                                <div className="flex gap-4">
                                    <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>
                                    <Button
                                        onClick={handlePayment}
                                        className="flex-1 bg-accent text-accent-foreground"
                                        disabled={!agreeTerms || isProcessing}
                                    >
                                        {isProcessing ? "Processing..." : `Pay $${total.toFixed(2)}`}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <Card className="sticky top-24">
                        <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Total to pay</span>
                                <span className="text-lg font-bold text-accent">${total.toFixed(2)}</span>
                            </div>
                            <Separator />
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Shield className="h-3 w-3" /> Secure SSL Encryption
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    )
}

// --- Главный компонент-враппер с Suspense ---
export default function CheckoutPage() {
    return (
        <div className="min-h-screen bg-background">
            <SiteHeader />
            <Suspense fallback={
                <div className="flex h-[60vh] items-center justify-center">
                    <div className="text-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
                        <p className="text-muted-foreground">Loading checkout details...</p>
                    </div>
                </div>
            }>
                <CheckoutContent />
            </Suspense>
            <SiteFooter />
        </div>
    )
}