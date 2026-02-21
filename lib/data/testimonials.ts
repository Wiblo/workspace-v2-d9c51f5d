/**
 * Testimonials data - customer reviews and ratings.
 * Used by: TestimonialsSection component (includes Review JSON-LD schema)
 *
 * The TestimonialsSection component automatically generates JSON-LD structured data
 * from this array, so search engines can display star ratings in results.
 */

export interface Testimonial {
  /** Unique identifier */
  id: string
  /** Customer's name */
  name: string
  /** The testimonial text/quote */
  text: string
  /** Rating out of 5 (e.g., 5, 4.5, 4) */
  rating: number
  /** Optional: customer's role, title, or location */
  role?: string
  /** Optional: customer's photo URL */
  avatar?: string
  /** Optional: date of the review */
  date?: string
  /** Optional: source of the review */
  source?: "google" | "facebook" | "yelp" | "website"
  /** Optional: whether this is a verified Google review */
  isGoogleVerified?: boolean
}

/** Google Business rating info */
export interface GoogleRating {
  /** Average rating (e.g., 4.8) */
  average: number
  /** Total number of reviews */
  count: number
  /** URL to Google Business page */
  url: string
}

/**
 * Customer testimonials.
 * Edit this array to add, remove, or modify testimonials.
 */
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Emma R.",
    text: "After months of lower back pain, Proactive Therapy completely changed my life. The physiotherapists took the time to properly assess my condition and designed a treatment plan that actually worked. I'm now pain-free and back to running.",
    rating: 5,
    role: "Marathon Runner",
    source: "google",
    isGoogleVerified: true,
    date: "1 week ago",
  },
  {
    id: "2",
    name: "Tom H.",
    text: "Outstanding care after my ACL surgery. The team at Proactive Therapy guided me through every stage of my rehabilitation. Their expertise and encouragement got me back on the football field faster than I ever expected.",
    rating: 5,
    role: "Football Player",
    source: "google",
    isGoogleVerified: true,
    date: "3 weeks ago",
  },
  {
    id: "3",
    name: "Sandra L.",
    text: "I'd been struggling with chronic neck pain from desk work for years. The manual therapy and posture programme they gave me has made a huge difference. I highly recommend them to anyone who spends long hours at a computer.",
    rating: 5,
    role: "Graphic Designer",
    source: "google",
    isGoogleVerified: true,
    date: "1 month ago",
  },
  {
    id: "4",
    name: "Michael B.",
    text: "Professional, knowledgeable, and genuinely caring. The clinic is spotless, appointments always run on time, and the results have been fantastic. This is the best physiotherapy practice I've ever been to.",
    rating: 5,
    role: "Construction Manager",
    source: "google",
    isGoogleVerified: true,
    date: "2 months ago",
  },
  {
    id: "5",
    name: "Priya K.",
    text: "The dry needling combined with exercise rehabilitation has done wonders for my shoulder injury. I was sceptical at first but the evidence-based approach at Proactive Therapy really delivers results. Very impressed.",
    rating: 5,
    role: "Yoga Instructor",
    source: "google",
    isGoogleVerified: true,
    date: "2 months ago",
  },
]

/**
 * Google Business rating info.
 * Update this with your actual Google Business data.
 */
export const googleRating: GoogleRating = {
  average: 4.9,
  count: 214,
  url: "https://g.page/r/proactive-therapy",
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Get all testimonials.
 */
export function getAllTestimonials(): Testimonial[] {
  return testimonials
}

/**
 * Get a subset of testimonials (e.g., for homepage).
 */
export function getTestimonialsPreview(count: number = 3): Testimonial[] {
  return testimonials.slice(0, count)
}

/**
 * Get only Google-verified reviews.
 */
export function getGoogleReviews(): Testimonial[] {
  return testimonials.filter((t) => t.source === "google" || t.isGoogleVerified)
}

/**
 * Calculate average rating from all testimonials.
 * Used for AggregateRating JSON-LD schema.
 */
export function getAverageRating(): number {
  if (testimonials.length === 0) return 0
  const total = testimonials.reduce((sum, t) => sum + t.rating, 0)
  return Math.round((total / testimonials.length) * 10) / 10 // Round to 1 decimal
}

/**
 * Get total number of testimonials.
 * Used for AggregateRating JSON-LD schema.
 */
export function getTestimonialCount(): number {
  return testimonials.length
}
