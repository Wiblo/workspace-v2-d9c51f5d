import Image from "next/image"
import { cn } from "@/lib/utils"
import { Container } from "@/components/layout/Container"
import { SectionWrapper } from "@/components/layout/SectionWrapper"

interface FeatureBlock {
  id: string
  title: string
  description: string
  image: string
  imageAlt: string
  imagePosition: "left" | "right"
}

export interface FeaturesSectionProps {
  className?: string
}

/**
 * About page features section with alternating image/text layout.
 * Edit the blocks array below to customize for your business.
 */
export function AboutFeatures({ className }: FeaturesSectionProps) {
  const blocks: FeatureBlock[] = [
    {
      id: "value-1",
      title: "Evidence-Based Care",
      description:
        "Every treatment we provide is grounded in the latest clinical research and best-practice guidelines. We don't rely on outdated techniques — our physiotherapists continuously update their knowledge so that your treatment reflects what the science says actually works.",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=800&fit=crop",
      imageAlt: "Physiotherapist reviewing clinical notes",
      imagePosition: "right",
    },
    {
      id: "value-2",
      title: "Patient-Centred Approach",
      description:
        "You are at the heart of everything we do. We take the time to understand your goals, your lifestyle, and what matters most to you — then build a personalised treatment plan around your individual needs. No cookie-cutter protocols here.",
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=800&fit=crop",
      imageAlt: "Physiotherapist consulting with a patient",
      imagePosition: "left",
    },
    {
      id: "value-3",
      title: "Results-Focused",
      description:
        "We measure our success by yours. Whether your goal is to return to sport, eliminate chronic pain, or simply carry the groceries without discomfort, we set clear milestones and track your progress every step of the way to make sure you get there.",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=800&fit=crop",
      imageAlt: "Patient completing rehabilitation exercise",
      imagePosition: "right",
    },
    {
      id: "value-4",
      title: "Continuous Learning",
      description:
        "The world of physiotherapy never stands still, and neither do we. Our team regularly attends conferences, professional development courses, and peer-learning sessions to ensure we always bring the most current and effective techniques to our patients.",
      image:
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=800&fit=crop",
      imageAlt: "Healthcare professionals in a training session",
      imagePosition: "left",
    },
  ]

  return (
    <SectionWrapper className={cn("bg-background", className)}>
      <Container>
        {blocks.map((block, index) => (
          <div key={block.id} className={cn(index > 0 && "mt-20 md:mt-32")}>
            <div
              className={cn(
                "flex flex-col items-center gap-10 md:gap-20 xl:gap-[140px]",
                block.imagePosition === "right"
                  ? "md:flex-row-reverse"
                  : "md:flex-row"
              )}
            >
              {/* Desktop Image */}
              <div className="relative hidden aspect-square w-full shrink-0 overflow-hidden rounded-4xl md:flex md:max-h-[300px] md:max-w-[300px] xl:max-h-[520px] xl:max-w-[520px]">
                <Image
                  src={block.image}
                  alt={block.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 300px, 520px"
                />
              </div>

              {/* Content */}
              <div className="flex w-full flex-col gap-8">
                {/* Heading */}
                <div className="flex w-full justify-center md:justify-start">
                  <h2 className="font-heading text-balance text-center text-3xl font-bold text-foreground md:text-left md:text-4xl lg:text-5xl">
                    {block.title}
                  </h2>
                </div>

                {/* Mobile Image */}
                <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-4xl md:hidden">
                  <Image
                    src={block.image}
                    alt={block.imageAlt}
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                </div>

                {/* Description */}
                <div className="flex w-full flex-col gap-8">
                  <p className="text-base font-medium leading-relaxed text-muted-foreground">
                    {block.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Container>
    </SectionWrapper>
  )
}
