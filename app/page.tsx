import type { Metadata } from "next"
import { HeroSection } from "@/components/sections/hero/HeroSection"
import { FeaturedServices } from "@/components/sections/services/FeaturedServices"
import { AboutPreview } from "@/components/sections/about/AboutPreview"
import { FeaturesSection } from "@/components/sections/features/FeaturesSection"
import { TestimonialsSection } from "@/components/sections/testimonials/TestimonialsSection"
import { CTASection } from "@/components/sections/cta/CTASection"
import { LocationSection } from "@/components/sections/location/LocationSection"
import { FAQSection } from "@/components/sections/faq/FAQSection"
import { businessInfo } from "@/lib/data/business-info"

export const metadata: Metadata = {
  title: `${businessInfo.name} | Expert Physiotherapy & Rehabilitation`,
  description:
    "Proactive Therapy is a leading physiotherapy practice offering expert manual therapy, exercise rehabilitation, sports physiotherapy, and more. Book your appointment today and start your recovery journey.",
  keywords: [
    "physiotherapy",
    "physical therapy",
    "rehabilitation",
    "sports physiotherapy",
    "manual therapy",
    "exercise rehabilitation",
    "dry needling",
    "hydrotherapy",
    "pain management",
    "injury recovery",
  ],
  openGraph: {
    title: `${businessInfo.name} | Expert Physiotherapy & Rehabilitation`,
    description:
      "Move better, feel better, live better with expert physiotherapy care from Proactive Therapy. Evidence-based treatment tailored to your recovery goals.",
    url: businessInfo.url,
    siteName: businessInfo.name,
    type: "website",
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedServices
        title="Our Most Popular Treatments"
        subtitle="From sports injuries to chronic pain, our physiotherapists deliver expert care across a wide range of conditions."
        ctaText="View All Services"
        ctaUrl="/services"
      />
      <AboutPreview />
      <FeaturesSection />
      <TestimonialsSection
        title="What Our Patients Say"
        subtitle="Hear from patients who have experienced the Proactive Therapy difference."
      />
      <CTASection />
      <LocationSection
        title="Visit Our Clinic"
        bookingText="Book Now"
      />
      <FAQSection
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about physiotherapy and what to expect at Proactive Therapy."
      />
    </>
  )
}
