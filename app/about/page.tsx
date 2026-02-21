import type { Metadata } from "next"
import { businessInfo } from "@/lib/data/business-info"
import { AboutHero } from "@/components/sections/hero/AboutHero"
import { AboutFullSection } from "@/components/sections/about/AboutFullSection"
import { AboutFeatures } from "@/components/sections/features/AboutFeatures"
import { TestimonialsSection } from "@/components/sections/testimonials/TestimonialsSection"
import { CTASection } from "@/components/sections/cta/CTASection"

export const metadata: Metadata = {
  title: "About Us | Proactive Therapy",
  description: `Learn about ${businessInfo.name} — our story, our team, and our passion for evidence-based physiotherapy. We're committed to helping you move better, feel better, and live better.`,
  openGraph: {
    title: `About Us | ${businessInfo.name}`,
    description: `Learn about ${businessInfo.name} — our story, our team, and our passion for evidence-based physiotherapy. We're committed to helping you move better, feel better, and live better.`,
  },
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutFullSection />
      <AboutFeatures />
      <TestimonialsSection
        title="What Our Patients Say"
        subtitle="Real stories from patients who have experienced the Proactive Therapy difference."
      />
      <CTASection />
    </>
  )
}
