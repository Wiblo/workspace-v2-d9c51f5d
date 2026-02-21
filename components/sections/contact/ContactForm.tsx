"use client"

import { useState } from "react"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const services = [
  "Manual Therapy",
  "Exercise Rehabilitation",
  "Sports Physiotherapy",
  "Dry Needling",
  "Postural Assessment",
  "Hydrotherapy",
  "General Enquiry",
]

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleServiceChange(value: string) {
    setFormData((prev) => ({ ...prev, service: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 rounded-2xl border border-border bg-card p-12 text-center shadow-sm">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="h-8 w-8 text-primary" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-semibold text-foreground">
            Message Received!
          </h3>
          <p className="text-muted-foreground">
            Thank you for getting in touch. One of our physiotherapists will
            contact you within one business day to confirm your appointment.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            setSubmitted(false)
            setFormData({
              name: "",
              email: "",
              phone: "",
              service: "",
              message: "",
            })
          }}
        >
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-8 shadow-sm md:p-10"
    >
      <div className="flex flex-col gap-1.5">
        <h2 className="text-xl font-semibold text-foreground">
          Book an Appointment
        </h2>
        <p className="text-sm text-muted-foreground">
          Fill in the form below and we&apos;ll get back to you within one business day.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Name */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Jane Smith"
            required
            value={formData.name}
            onChange={handleChange}
            className="h-11"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="jane@example.com"
            required
            value={formData.email}
            onChange={handleChange}
            className="h-11"
          />
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="(555) 123-4567"
            value={formData.phone}
            onChange={handleChange}
            className="h-11"
          />
        </div>

        {/* Service of Interest */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="service">Service of Interest</Label>
          <Select onValueChange={handleServiceChange} value={formData.service}>
            <SelectTrigger id="service" className="h-11 w-full">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service} value={service}>
                  {service}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us about your condition, symptoms, or any questions you have..."
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className="resize-none"
        />
      </div>

      <Button
        type="submit"
        className="h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        Send Message
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        By submitting this form, you agree to our privacy policy. We will never share your information.
      </p>
    </form>
  )
}
