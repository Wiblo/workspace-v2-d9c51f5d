import type { Metadata } from "next"
import { businessInfo } from "@/lib/data/business-info"
import { ServicesHero } from "@/components/sections/hero/ServicesHero"
import { ServicesGrid } from "@/components/sections/services/ServicesGrid"
import { CTASection } from "@/components/sections/cta/CTASection"

export const metadata: Metadata = {
  title: "Our Physiotherapy Services",
  description: `Explore the full range of physiotherapy services at ${businessInfo.name}. From manual therapy and sports physiotherapy to dry needling and hydrotherapy — we provide expert, personalised care.`,
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <CTASection />
    </>
  )
}
