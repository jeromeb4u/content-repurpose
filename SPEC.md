# ContentRepurpose — Specification

## 1. Concept & Vision

ContentRepurpose AI transforms the tedious process of turning one long-form piece of content into a full cross-platform content army. Paste a URL or upload a transcript, and in 60 seconds get back 10 tweets, 5 LinkedIn posts, a newsletter draft, and a video short script — all formatted for their respective platforms. It's the creator's unfair advantage: volume without the grind.

The vibe is **dark, punchy, and energetic** — like a late-night creative session where the coffee is strong and the ideas are flowing. The pink/violet palette screams creative energy; the dark background says "this tool is serious."

## 2. Design Language

**Aesthetic:** Dark creative studio — not corporate SaaS. Confident use of color, strong contrast, bold typography.

**Color Palette:**
- Background: `#0f172a` (slate-950)
- Surface: `#1e293b` (slate-800)
- Border: `#334155` (slate-700)
- Primary: `#f43f5e` (rose-500 — pink, energy/creativity)
- Secondary: `#8b5cf6` (violet-500)
- Success: `#10b981` (emerald-500)
- Text: `#f8fafc` (slate-50)
- Muted: `#94a3b8` (slate-400)

**Typography:**
- Font: Inter (Google Fonts)
- Headings: Bold, large
- Body: Regular, clean

**Spatial System:**
- Generous padding in hero and sections
- Tight, dense in feature cards
- Consistent 8px base unit

**Motion Philosophy:**
- Subtle fade-in on scroll for sections
- Hover lifts on cards
- CTA button pulse/glow effect
- Loading state with animated gradient

**Visual Assets:**
- Lucide React icons
- Gradient accents (primary → secondary)
- Glowing effects on key CTAs

## 3. Layout & Structure

**Page Sections (top to bottom):**
1. **NavBar** — sticky, blurs on scroll. Logo | Features | Pricing | Login | Try Free (CTA)
2. **Hero** — Full-width, centered headline, subtext, dual CTAs, mock demo preview
3. **Demo** — Interactive mock: URL input → animated loading → output cards (Twitter/LinkedIn/Newsletter)
4. **Features Grid** — 6 feature cards in 3x2 grid
5. **How It Works** — 3 horizontal steps with icons
6. **Stats Bar** — 4 stats in a horizontal strip
7. **Testimonials** — 3 creator cards
8. **Pricing** — 3 pricing tiers side by side
9. **CTA** — Full-width call to action
10. **Footer** — Links and copyright

**Responsive:** Single column on mobile, multi-column on md+.

## 4. Features & Interactions

### NavBar
- Sticky with backdrop blur
- Mobile: hamburger menu
- "Try Free" button glows with primary color

### Hero
- Headline: "One piece of content. Every platform. Zero grinding."
- Sub: "Paste a URL or upload a transcript. Get back 10 tweets, 5 LinkedIn posts, 1 newsletter draft, and 1 video short — fully formatted and ready to post."
- CTA: "Start Creating Free" (primary) + "See Demo" (ghost)
- Background: subtle gradient overlay

### Demo Section
- Input field with placeholder "Paste a blog URL or transcript..."
- "Repurpose" button
- On click: loading spinner (2s simulated), then output cards fade in
- Output cards: Twitter thread (3 tweets shown), LinkedIn post, Newsletter draft
- Each card has "Copy" button

### Features Grid
- 6 cards: Multi-Platform Output, Platform-Specific Formatting, Thread Generator, Newsletter Draft, Video Hook Extractor, Hashtag Bundle
- Each card: icon, title, description
- Hover: lift + border glow

### How It Works
- Step 1: Paste/Upload (upload icon)
- Step 2: AI Repurposes (sparkles icon)
- Step 3: Copy & Post (share icon)
- Connected by dotted line on desktop

### Stats Bar
- "50,000+ Creators", "1M+ Repurposes", "60s Avg Time", "4.9★ Rating"

### Testimonials
- 3 cards with avatar, name, handle, quote
- Realistic creator quotes about time saved

### Pricing
- **Starter** $0/mo — 5 repurposes/mo, Core formats
- **Creator** $19/mo — 50 repurposes/mo, Priority processing, All formats
- **Studio** $49/mo — Unlimited, Team collaboration, API access
- Creator tier highlighted with primary border glow

### CTA
- "Ready to stop grinding?" headline
- "Start Repurposing Free" button

### Footer
- Logo, tagline
- Links: Features, Pricing, Blog, Privacy, Terms
- Social icons (Twitter, LinkedIn, GitHub)

## 5. Component Inventory

| Component | States |
|---|---|
| NavBar | Default, scrolled (blur), mobile-menu-open |
| Button (primary) | Default, hover (glow), active, disabled |
| Button (ghost) | Default, hover (border glow), active |
| DemoInput | Empty, focused, filled, loading, output |
| FeatureCard | Default, hover (lift + glow) |
| PricingCard | Default, highlighted (Creator), hover |
| TestimonialCard | Default |
| StatsItem | Default |
| StepItem | Default |
| OutputCard | Default, copied |

## 6. Technical Approach

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (via `@import "tailwindcss"` + `@theme {}`)
- **Icons:** Lucide React
- **Font:** Inter via `next/font/google`
- **Animations:** CSS transitions + Tailwind utilities
- **No external API calls** — all demo content is hardcoded/mock for landing page
- **Deploy:** Vercel CLI with token
