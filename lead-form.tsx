"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface FormData {
  first_name: string
  email: string
  phone: string
  segment: string
}

export function LeadForm() {
  const [formData, setFormData] = useState<FormData>({
    first_name: "",
    email: "",
    phone: "",
    segment: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage("")

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        // Redirect to thank you page
        window.location.href = "/thank-you"
      } else {
        const error = await response.json()
        setMessage(error.message || "Something went wrong. Please try again.")
      }
    } catch (error) {
      setMessage("Network error. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Card className="shadow-elegant-lg border-border/50">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-foreground">Get Your Free Guide</CardTitle>
        <CardDescription className="text-muted-foreground">
          Enter your details below to receive the complete guide
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="first_name" className="text-sm font-medium text-foreground">
              First Name *
            </Label>
            <Input
              id="first_name"
              type="text"
              value={formData.first_name}
              onChange={(e) => handleInputChange("first_name", e.target.value)}
              required
              className="bg-input border-border focus:border-brand-accent focus:ring-brand-accent/20"
              placeholder="Enter your first name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-foreground">
              Email Address *
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              required
              className="bg-input border-border focus:border-brand-accent focus:ring-brand-accent/20"
              placeholder="Enter your email address"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium text-foreground">
              Phone Number (Optional)
            </Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              className="bg-input border-border focus:border-brand-accent focus:ring-brand-accent/20"
              placeholder="Enter your phone number"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="segment" className="text-sm font-medium text-foreground">
              I'm interested in *
            </Label>
            <Select value={formData.segment} onValueChange={(value) => handleInputChange("segment", value)} required>
              <SelectTrigger className="bg-input border-border focus:border-brand-accent focus:ring-brand-accent/20">
                <SelectValue placeholder="Select your interest" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="airbnb-hosting">Airbnb Hosting</SelectItem>
                <SelectItem value="vacation-rentals">Vacation Rentals</SelectItem>
                <SelectItem value="property-management">Property Management</SelectItem>
                <SelectItem value="real-estate-investing">Real Estate Investing</SelectItem>
                <SelectItem value="hospitality-business">Hospitality Business</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {message && (
            <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg border border-destructive/20">
              {message}
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-accent hover:bg-brand-accent/90 text-black font-semibold py-3 transition-colors"
          >
            {isSubmitting ? "Sending..." : "Get My Free Guide"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
