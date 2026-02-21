import type { Metadata } from "next"
import { businessInfo } from "@/lib/data/business-info"
import { Container } from "@/components/layout/Container"
import { SectionWrapper } from "@/components/layout/SectionWrapper"
import { ContactHero } from "@/components/sections/contact/ContactHero"
import { ContactForm } from "@/components/sections/contact/ContactForm"
import { ContactInfo } from "@/components/sections/contact/ContactInfo"

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: `Contact ${businessInfo.name} to book a physiotherapy appointment. Call us at ${businessInfo.phone} or send us a message and we'll get back to you within one business day.`,
}

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <SectionWrapper className="bg-background">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px]">
            {/* Form - takes priority on mobile */}
            <ContactForm />

            {/* Contact Info sidebar */}
            <ContactInfo />
          </div>
        </Container>
      </SectionWrapper>
    </>
  )
}
