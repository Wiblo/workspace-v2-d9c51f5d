# Brand Guide — Proactive Therapy

## Overview

Proactive Therapy is a premium physiotherapy clinic with a professional, evidence-based, and caring identity. The brand uses a rich, confident purple as its primary color — conveying expertise, trust, and a sense of vitality. The overall feel is clean and modern with warmth: clinical precision without sterility, approachable without being casual.

**Tagline**: "Move Better. Feel Better. Live Better."

---

## Colors

### Primary Palette

| Token | Color | Purpose |
|-------|-------|---------|
| **Primary** | Rich Purple `oklch(0.50 0.20 300)` | Buttons, links, CTAs — the core brand color |
| **Primary Foreground** | Near-white `oklch(0.98 0 0)` | Text on primary backgrounds |
| **Secondary** | Soft Lavender `oklch(0.94 0.04 300)` | Subtle section backgrounds, cards, alt areas |
| **Secondary Foreground** | Deep Purple-Gray `oklch(0.22 0.04 300)` | Text on secondary backgrounds |

### Neutral Palette

| Token | Color | Purpose |
|-------|-------|---------|
| **Background** | Warm White `oklch(0.995 0 0)` | Page background |
| **Foreground** | Dark Warm Charcoal `oklch(0.15 0.01 300)` | Body text |
| **Muted** | Very Light Lavender `oklch(0.96 0.01 300)` | Quiet backgrounds, disabled states |
| **Muted Foreground** | Medium Gray-Purple `oklch(0.48 0.02 300)` | Secondary text, captions |
| **Accent** | Light Lavender `oklch(0.92 0.04 300)` | Hover states, highlights |
| **Accent Foreground** | Deep Purple-Gray `oklch(0.22 0.03 300)` | Text on accent |
| **Border** | Soft Lavender Border `oklch(0.90 0.02 300)` | Dividers, input borders |

### OKLCH Values

#### Light Mode

```css
--background: oklch(0.995 0 0);
--foreground: oklch(0.15 0.01 300);
--card: oklch(1 0 0);
--card-foreground: oklch(0.15 0.01 300);
--popover: oklch(1 0 0);
--popover-foreground: oklch(0.15 0.01 300);
--primary: oklch(0.50 0.20 300);
--primary-foreground: oklch(0.98 0 0);
--secondary: oklch(0.94 0.04 300);
--secondary-foreground: oklch(0.22 0.04 300);
--muted: oklch(0.96 0.01 300);
--muted-foreground: oklch(0.48 0.02 300);
--accent: oklch(0.92 0.04 300);
--accent-foreground: oklch(0.22 0.03 300);
--destructive: oklch(0.577 0.245 27.325);
--border: oklch(0.90 0.02 300);
--input: oklch(0.90 0.02 300);
--ring: oklch(0.50 0.20 300);
```

#### Dark Mode

```css
--background: oklch(0.13 0.02 300);
--foreground: oklch(0.96 0.005 300);
--card: oklch(0.17 0.02 300);
--card-foreground: oklch(0.96 0.005 300);
--popover: oklch(0.17 0.02 300);
--popover-foreground: oklch(0.96 0.005 300);
--primary: oklch(0.68 0.18 300);
--primary-foreground: oklch(0.13 0.02 300);
--secondary: oklch(0.22 0.03 300);
--secondary-foreground: oklch(0.96 0.005 300);
--muted: oklch(0.22 0.03 300);
--muted-foreground: oklch(0.65 0.02 300);
--accent: oklch(0.26 0.05 300);
--accent-foreground: oklch(0.96 0.005 300);
--destructive: oklch(0.704 0.191 22.216);
--border: oklch(1 0 0 / 10%);
--input: oklch(1 0 0 / 15%);
--ring: oklch(0.68 0.18 300);
```

### Color Hue Reference

- **Hue 300** = Purple (Proactive Therapy's primary brand color)
- **Chroma 0.20** = Rich, confident purple — vibrant but professional
- **Chroma 0.01–0.04** = Very subtle purple tint in neutrals for cohesion

---

## Typography

### Fonts

| Role | Font | Characteristics |
|------|------|-----------------|
| **Headings** | Plus Jakarta Sans | Modern, slightly geometric, confident. Premium feel with warmth — perfect for a progressive health clinic |
| **Body** | DM Sans | Clean, friendly, highly legible. Approachable without being casual |

### Rationale

Plus Jakarta Sans brings contemporary energy and distinction to headings — it's distinctive enough to feel premium without being ornate. DM Sans pairs seamlessly, providing excellent readability for body copy while sharing a warm, rounded geometry that keeps the tone approachable.

### Implementation

Fonts are loaded via `next/font/google` in `app/layout.tsx`:

```tsx
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google'

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700', '800'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600'],
})
```

Then applied in HTML tag:
```tsx
<html className={`${jakartaSans.variable} ${dmSans.variable}`}>
```

Referenced in CSS:
```css
@theme inline {
  --font-sans: var(--font-sans);
  --font-heading: var(--font-heading);
}
```

---

## Shape & Space

### Border Radius

| Variable | Value | Feel |
|----------|-------|------|
| `--radius` | `0.75rem` | Soft and approachable — modern healthcare aesthetic |

**Feel**: Rounded corners convey approachability and warmth while staying professional. Not so round as to feel playful, not sharp enough to feel cold or clinical.

### Spacing

- Section padding: `py-16 md:py-24`
- Card padding: `p-6` or `p-8`
- Gap between items: `gap-4` to `gap-8`
- Generous whitespace — creates a clean, premium feel

---

## Visual Guidelines

### Do

- Use primary purple only for buttons, links, and key CTAs
- Keep backgrounds neutral (white, very light lavender)
- Add subtle purple undertones to grays for cohesion
- Use generous whitespace to breathe premium energy
- Maintain strong contrast for readability (WCAG AA minimum)
- Use Plus Jakarta Sans for all headings and section titles
- Keep the tone clean and modern — let whitespace do the work

### Don't

- Don't use gradients (solid colors only)
- Don't use glow effects as primary affordances
- Don't overuse the primary purple — it should feel special
- Don't use pure black (#000) — use the `foreground` token
- Don't mix many colors — the palette is intentionally restrained
- Don't use emojis as icons — use lucide-react

---

## Component Patterns

### Buttons

```tsx
// Primary action
className="bg-primary text-primary-foreground hover:bg-primary/90"

// Secondary action
className="bg-secondary text-secondary-foreground hover:bg-secondary/80"

// Outline
className="border border-primary text-primary hover:bg-accent"
```

### Cards

```tsx
className="bg-card text-card-foreground border border-border rounded-lg"
```

### Section Backgrounds (Alternating)

```tsx
// White sections (default)
className="bg-background"

// Subtle purple-tinted sections for visual breaks
className="bg-secondary/50"
// or
className="bg-muted"
```

### Headings

```tsx
// Use font-heading class for section headings (Plus Jakarta Sans)
className="font-heading text-4xl font-bold text-balance text-foreground"
```

---

## Accessibility

- Primary purple on white: ~5.2:1 contrast ratio (WCAG AA compliant)
- Foreground on background: ~12:1 contrast ratio (WCAG AAA)
- All interactive elements have visible focus states (ring uses primary purple)
- Minimum touch target: 44x44px
- Dark mode primary is lightened to `oklch(0.68 0.18 300)` to maintain contrast on dark backgrounds
