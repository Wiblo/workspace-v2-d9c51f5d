import Image from "next/image"
import { cn } from "@/lib/utils"
import { Container } from "@/components/layout/Container"
import { SectionWrapper } from "@/components/layout/SectionWrapper"

export interface AboutFullSectionProps {
  className?: string
}

/**
 * Full about section for the dedicated about page.
 * Edit the content below to customize for your business.
 */
export function AboutFullSection({ className }: AboutFullSectionProps) {
  return (
    <SectionWrapper className={cn("bg-background", className)}>
      <Container>
        <div className="flex flex-col items-center gap-10 md:flex-row md:gap-20 xl:gap-[140px]">
          {/* Desktop Image */}
          <div className="relative hidden aspect-square w-full shrink-0 overflow-hidden rounded-4xl md:flex md:max-h-[300px] md:max-w-[300px] xl:max-h-[520px] xl:max-w-[520px]">
            <Image
              src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=800&fit=crop"
              alt="Physiotherapist working with a patient"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 300px, 520px"
              priority
            />
          </div>

          {/* Content */}
          <div className="flex w-full flex-col gap-8">
            {/* Heading */}
            <div className="flex w-full justify-center md:justify-start">
              <h1 className="font-heading text-balance text-center text-3xl font-bold text-foreground md:text-left md:text-4xl lg:text-5xl">
                Our Story
              </h1>
            </div>

            {/* Mobile Image */}
            <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-4xl md:hidden">
              <Image
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=800&fit=crop"
                alt="Physiotherapist working with a patient"
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>

            {/* Paragraphs */}
            <div className="flex w-full flex-col gap-4">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Proactive Therapy was founded on a simple belief: everyone deserves
                access to evidence-based physiotherapy that genuinely works. From
                day one, our mission has been to help people move better, feel
                better, and live better — not just manage their symptoms, but
                address the root cause.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Our team of highly qualified physiotherapists brings years of
                clinical experience across sports injuries, post-surgical
                rehabilitation, chronic pain, and workplace injuries. We stay at
                the cutting edge of physiotherapy practice, combining the latest
                research with hands-on expertise to deliver personalised treatment
                plans tailored to each patient&apos;s unique goals.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Our state-of-the-art clinic provides a warm, welcoming environment
                where you feel supported every step of the way. We take the time to
                listen, understand your situation, and work collaboratively with you
                — because the best outcomes happen when patients are active partners
                in their own recovery.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  )
}
