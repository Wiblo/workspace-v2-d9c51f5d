/**
 * FAQ data - frequently asked questions and answers.
 * Used by: FAQSection component (includes FAQPage JSON-LD schema)
 *
 * The FAQSection component automatically generates JSON-LD structured data
 * from this array, so search engines can display rich FAQ results.
 */

export interface FAQ {
  /** Unique identifier for accordion state */
  id: string
  /** The question being asked */
  question: string
  /** The answer to the question */
  answer: string
}

/**
 * Frequently asked questions.
 * Edit this array to add, remove, or modify FAQs.
 */
export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "Do I need a referral to see a physiotherapist?",
    answer:
      "No, you do not need a referral to book an appointment at Proactive Therapy. You can contact us directly and we will get you in as soon as possible. However, if you have private health insurance or are claiming through WorkCover or a similar scheme, you may need a referral — we recommend checking with your insurer.",
  },
  {
    id: "faq-2",
    question: "What should I expect on my first visit?",
    answer:
      "Your first appointment is a comprehensive assessment. Your physiotherapist will take a detailed history of your condition, perform a physical examination, and discuss your goals. By the end of the session you will have a clear diagnosis, an explanation of what is causing your pain, and a personalised treatment plan. Most patients also receive hands-on treatment during their initial consultation.",
  },
  {
    id: "faq-3",
    question: "How many sessions will I need?",
    answer:
      "The number of sessions varies depending on the nature and severity of your condition, as well as how long you have had it. Acute injuries often respond within 3–6 sessions, while chronic or complex conditions may require more. Your physiotherapist will give you a realistic estimate at your first appointment and regularly review your progress.",
  },
  {
    id: "faq-4",
    question: "Is physiotherapy covered by health insurance?",
    answer:
      "Most private health insurance plans with 'extras' cover include physiotherapy rebates. The amount depends on your specific policy and level of cover. We recommend calling your insurer before your first appointment to confirm your entitlements. We have HICAPS on-site, so you can claim your rebate instantly at the clinic.",
  },
  {
    id: "faq-5",
    question: "What should I wear to my appointment?",
    answer:
      "Wear comfortable, loose-fitting clothing that allows easy access to the area being treated. For lower limb assessments, shorts are ideal. For shoulder or upper back treatment, a singlet or loose t-shirt works well. We have gowns available if required.",
  },
  {
    id: "faq-6",
    question: "Can physiotherapy help with my chronic pain?",
    answer:
      "Yes. Physiotherapy is one of the most effective, evidence-based treatments for chronic pain. Our therapists use a combination of manual therapy, targeted exercise, education, and pain management strategies to help you reduce pain, improve function, and regain quality of life. We take a holistic approach that addresses both the physical and psychological aspects of persistent pain.",
  },
]

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Get all FAQs.
 */
export function getAllFAQs(): FAQ[] {
  return faqs
}

/**
 * Get a subset of FAQs (e.g., for homepage preview).
 */
export function getFAQsPreview(count: number = 3): FAQ[] {
  return faqs.slice(0, count)
}
