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
 * Homepage features section with alternating image/text layout.
 * Edit the blocks array below to customize for your business.
 */
export function FeaturesSection({ className }: FeaturesSectionProps) {
  const blocks: FeatureBlock[] = [
    {
      id: "feature-1",
      title: "Expert, Evidence-Based Care",
      description:
        "Our highly qualified physiotherapists stay at the forefront of the latest research and clinical techniques. Every treatment plan is grounded in evidence-based practice and tailored specifically to you. We take the time to fully understand your condition, your goals, and your lifestyle — so you receive care that genuinely works.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=800&fit=crop",
      imageAlt: "Physiotherapist performing expert hands-on treatment",
      imagePosition: "right",
    },
    {
      id: "feature-2",
      title: "A Personalised Treatment Plan",
      description:
        "No two patients are the same, and neither are their treatment plans. After a thorough initial assessment, your physiotherapist will design a programme built around your specific injury, fitness level, and recovery goals. We combine hands-on therapy, targeted exercise, and practical education to help you recover faster and stay injury-free.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=800&fit=crop",
      imageAlt: "Physiotherapist reviewing personalised treatment plan with patient",
      imagePosition: "left",
    },
    {
      id: "feature-3",
      title: "Lasting Results, Not Quick Fixes",
      description:
        "At Proactive Therapy, we focus on long-term outcomes. Our goal is not just to relieve your pain today, but to address the root causes so it doesn't come back. We empower you with the knowledge and tools to maintain your health beyond the clinic — because true recovery means getting back to the life you love.",
      image: "https://images.unsplash.com/photo-1620058024897-7e0a81cac6b7?w=800&h=800&fit=crop",
      imageAlt: "Patient celebrating recovery and return to active lifestyle",
      imagePosition: "right",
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
