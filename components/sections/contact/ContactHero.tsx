import { Container } from "@/components/layout/Container"
import { SectionWrapper } from "@/components/layout/SectionWrapper"

export function ContactHero() {
  return (
    <SectionWrapper className="bg-muted/40 border-b border-border py-16 md:py-20">
      <Container>
        <div className="flex flex-col gap-4">
          <span className="inline-flex items-center">
            <span className="border-l-4 border-primary pl-4 text-base font-medium text-muted-foreground md:text-lg">
              Get in Touch
            </span>
          </span>
          <h1 className="font-heading text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Book an Appointment
          </h1>
          <p className="max-w-2xl text-pretty text-lg text-muted-foreground">
            Ready to start your recovery? Reach out to our friendly team and
            we&apos;ll find a time that works for you. We aim to respond within one
            business day.
          </p>
        </div>
      </Container>
    </SectionWrapper>
  )
}
