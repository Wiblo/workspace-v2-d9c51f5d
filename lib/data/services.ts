/**
 * Services data - defines all services offered by the business.
 * Used by: FeaturedServices, ServicesGrid, ServiceCard, /services/[slug] pages
 *
 * This data drives:
 * - Service cards on homepage (FeaturedServices)
 * - Services listing page (ServicesGrid)
 * - Individual service detail pages (ServiceDetailSection)
 * - Service JSON-LD schema
 */

export interface Service {
  /** URL-friendly identifier (e.g., "deep-tissue-massage") */
  slug: string
  /** Display name */
  name: string
  /** Short description for cards (1-2 sentences) */
  shortDescription: string
  /** Full description for detail page (can be multiple paragraphs) */
  description: string
  /** Lucide icon name (e.g., "Heart", "Zap", "Clock") */
  icon?: string
  /** Image path or URL */
  image?: string
  /** Alt text for image */
  imageAlt?: string
  /** Show on homepage featured section */
  featured?: boolean
  /** Duration (e.g., "60 minutes") */
  duration?: string
  /** Price (e.g., "$80" or "From $50") */
  price?: string
  /** List of benefits/features */
  benefits?: string[]
  /** Who this service is ideal for */
  idealFor?: string[]
}

/**
 * All services offered by the business.
 * Edit this array to add, remove, or modify services.
 */
export const services: Service[] = [
  {
    slug: "manual-therapy",
    name: "Manual Therapy",
    shortDescription:
      "Hands-on treatment to restore joint mobility, reduce pain, and improve movement through skilled manual techniques.",
    description:
      "Manual therapy is a highly effective, hands-on treatment approach used by our experienced physiotherapists to diagnose and treat musculoskeletal pain and dysfunction. Techniques include joint mobilisation, manipulation, soft tissue release, and myofascial work.\n\nOur therapists tailor each session to your specific needs, addressing root causes rather than just symptoms. Manual therapy is especially effective for neck and back pain, headaches, sports injuries, and post-surgical rehabilitation.",
    icon: "Hand",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
    imageAlt: "Physiotherapist performing manual therapy on a patient",
    featured: true,
    duration: "45 min",
    price: "From $90",
    benefits: [
      "Reduces joint pain and stiffness",
      "Restores range of motion",
      "Accelerates recovery from injury",
      "Improves posture and alignment",
    ],
    idealFor: [
      "Neck and back pain sufferers",
      "Sports injury recovery",
      "Post-surgical rehabilitation",
      "Chronic musculoskeletal conditions",
    ],
  },
  {
    slug: "exercise-rehabilitation",
    name: "Exercise Rehabilitation",
    shortDescription:
      "Personalised exercise programmes designed to rebuild strength, stability, and function after injury or surgery.",
    description:
      "Exercise rehabilitation is at the core of what we do at Proactive Therapy. Our physiotherapists design individualised, progressive exercise programmes based on your goals, fitness level, and injury history.\n\nWhether you are recovering from an ACL tear, a shoulder reconstruction, or chronic back pain, our evidence-based approach ensures you rebuild strength safely and return to the activities you love. We provide guided in-clinic sessions and a home exercise plan to keep you progressing between appointments.",
    icon: "Dumbbell",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop",
    imageAlt: "Patient performing rehabilitation exercises with physiotherapist",
    featured: true,
    duration: "60 min",
    price: "From $110",
    benefits: [
      "Rebuilds strength and stability",
      "Prevents re-injury",
      "Improves athletic performance",
      "Supports long-term wellbeing",
    ],
    idealFor: [
      "Post-surgical patients",
      "Athletes returning to sport",
      "Chronic pain management",
      "General fitness and strength",
    ],
  },
  {
    slug: "sports-physiotherapy",
    name: "Sports Physiotherapy",
    shortDescription:
      "Specialised assessment and treatment for sports injuries to get you back to peak performance as quickly as possible.",
    description:
      "Sports physiotherapy combines expert injury assessment with sport-specific rehabilitation strategies. Our therapists understand the demands of your sport and work to get you back competing at full capacity.\n\nFrom acute sprains and strains to overuse injuries and performance optimisation, we provide comprehensive care for athletes of all levels — from weekend warriors to elite competitors. We collaborate with coaches and trainers to ensure a seamless return to sport.",
    icon: "Trophy",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&h=600&fit=crop",
    imageAlt: "Sports physiotherapy treatment session",
    featured: true,
    duration: "45 min",
    price: "From $95",
    benefits: [
      "Sport-specific rehabilitation",
      "Faster return to competition",
      "Performance enhancement",
      "Injury prevention strategies",
    ],
    idealFor: [
      "Amateur and elite athletes",
      "Team sport players",
      "Runners and cyclists",
      "Gym and fitness enthusiasts",
    ],
  },
  {
    slug: "dry-needling",
    name: "Dry Needling",
    shortDescription:
      "A targeted technique using fine needles to release muscle trigger points and relieve persistent pain.",
    description:
      "Dry needling is a modern, evidence-based technique where thin needles are inserted into myofascial trigger points — tight, painful knots in muscles — to release tension and reduce pain. It is particularly effective for chronic muscle tightness, headaches, and referred pain.\n\nOur qualified physiotherapists use dry needling as part of a broader treatment plan, combined with manual therapy and exercise to deliver lasting results. Most patients experience significant relief after just a few sessions.",
    icon: "Zap",
    image: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=800&h=600&fit=crop",
    imageAlt: "Dry needling treatment for muscle pain",
    featured: false,
    duration: "30 min",
    price: "From $75",
    benefits: [
      "Releases muscle trigger points",
      "Reduces chronic pain",
      "Improves muscle flexibility",
      "Complements other therapies",
    ],
    idealFor: [
      "Chronic muscle pain",
      "Tension headaches",
      "Myofascial pain syndrome",
      "Stubborn trigger points",
    ],
  },
  {
    slug: "postural-assessment",
    name: "Postural Assessment",
    shortDescription:
      "Comprehensive analysis of your posture and movement patterns to identify imbalances and prevent future injury.",
    description:
      "Our detailed postural and movement assessment identifies underlying biomechanical issues that contribute to pain, poor performance, and recurring injuries. Using clinical observation and movement analysis tools, we map out the root causes of your problems.\n\nFollowing the assessment, you receive a personalised report with clear recommendations, a targeted exercise programme, and practical advice for improving your posture at work, during exercise, and in daily life.",
    icon: "ScanLine",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    imageAlt: "Postural assessment and movement analysis",
    featured: false,
    duration: "60 min",
    price: "From $120",
    benefits: [
      "Identifies root causes of pain",
      "Prevents recurring injuries",
      "Improves posture and movement",
      "Personalised corrective programme",
    ],
    idealFor: [
      "Office workers with desk pain",
      "Athletes with recurring injuries",
      "People with chronic back/neck pain",
      "Anyone wanting to move better",
    ],
  },
  {
    slug: "hydrotherapy",
    name: "Hydrotherapy",
    shortDescription:
      "Therapeutic exercise in a heated pool, ideal for rehabilitation when land-based exercise is too painful.",
    description:
      "Hydrotherapy uses the properties of warm water — buoyancy, resistance, and heat — to facilitate movement and exercise that would be too painful or difficult on land. It is particularly beneficial for patients with severe arthritis, neurological conditions, post-operative rehabilitation, and chronic pain.\n\nOur hydrotherapy sessions are led by qualified physiotherapists in a private, climate-controlled pool, ensuring a safe and therapeutic environment for all ages and fitness levels.",
    icon: "Waves",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
    imageAlt: "Hydrotherapy pool rehabilitation session",
    featured: false,
    duration: "45 min",
    price: "From $100",
    benefits: [
      "Low-impact rehabilitation",
      "Reduces joint pain and swelling",
      "Improves mobility and strength",
      "Suitable for all fitness levels",
    ],
    idealFor: [
      "Arthritis and joint conditions",
      "Post-operative recovery",
      "Neurological rehabilitation",
      "Chronic pain conditions",
    ],
  },
]

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Get a single service by its slug.
 * Returns undefined if not found.
 */
export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug)
}

/**
 * Get all services marked as featured.
 * Used for homepage featured services section.
 */
export function getFeaturedServices(): Service[] {
  return services.filter((service) => service.featured)
}

/**
 * Get all services.
 * Used for services listing page.
 */
export function getAllServices(): Service[] {
  return services
}

/**
 * Get all service slugs.
 * Used for generateStaticParams in dynamic routes.
 */
export function getAllServiceSlugs(): string[] {
  return services.map((service) => service.slug)
}
