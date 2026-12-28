# UI/UX Specification: FreelanceConnect

## 1. Aesthetic Direction & Visual Guardrails
* **Named Aesthetic Direction:** *Editorial & Financial Trust* — Warm editorial typography paired with crisp financial clarity, tactile paper-like contrast, and zero eye strain.
* **Color Discipline:** Zero default blue or indigo (`bg-blue-*`, `text-blue-*`, `border-blue-*`, `bg-indigo-*`) anywhere in the product. Primary actions and active indicators use Deep Forest Emerald (`#046C4E`).
* **Surface Hierarchy:**
  * **Primary Canvas:** Warm Alabaster (`#FAF9F6`)
  * **Elevated Cards & Drawers:** Pure Crisp White (`#FFFFFF`) with `1px solid #E6E2DA` hairline borders and subtle hover border shift to `#C8C2B6`
  * **Secondary / Filter Surfaces:** Soft Warm Stone (`#F3F1EC`)

---

## 2. Deterministic Design Tokens

### Color Palette Tokens
```css
:root {
  --background: #FAF9F6;        /* Warm Alabaster Canvas */
  --foreground: #121417;        /* Deep Charcoal Ink */
  --card: #FFFFFF;              /* Elevated Cards & Drawers */
  --card-foreground: #121417;
  --primary: #046C4E;           /* Deep Forest Emerald CTA & Active */
  --primary-hover: #03543F;     /* Primary Hover */
  --primary-foreground: #FFFFFF;
  --secondary: #F3F1EC;         /* Soft Warm Stone Surface */
  --secondary-foreground: #121417;
  --muted: #F3F1EC;
  --muted-foreground: #525866;
  --accent: #F3F1EC;
  --accent-foreground: #046C4E;
  --border: #E6E2DA;            /* 1px Hairline Border */
  --border-hover: #C8C2B6;      /* Hover Border Shift */
  --text-primary: #121417;      /* Deep Charcoal Ink */
  --text-secondary: #525866;    /* Secondary Copy */
  --text-muted: #8A909E;        /* Muted Metadata */
  --status-error: #DC2626;
}
```

### Semantic Escrow & Status Badges
* `HELD_IN_ESCROW` / `SUBMITTED`: Warm Amber background (`#FEF3C7`), border (`#F59E0B`), text (`#92400E`).
* `RELEASED` / `VERIFIED`: Mint Emerald background (`#DCFCE7`), border (`#10B981`), text (`#065F46`).
* `OPEN` / `ACTIVE` / `DRAFT`: Slate Neutral background (`#F1F5F9`), border (`#CBD5E1`), text (`#334155`).
* `DISPUTED`: Crimson Alert background (`#FEE2E2`), border (`#EF4444`), text (`#991B1B`).

### Typography Scale
* **Display / Hero Headlines:** `Instrument Serif` for high-contrast editorial authority on main page headers.
* **UI & Body Copy:** `Plus Jakarta Sans` (weights 400, 500, 600, 700) with `-0.02em` tracking on section titles.
* **Financial Figures, Bids & Escrow Ledger:** `JetBrains Mono` with `font-variant-numeric: tabular-nums` on all dollar amounts, milestone payouts, platform fees, and proposal counts.

---

## 3. Layout, Card Anatomy & Purposeful Motion
* **Header:** Sticky 64px translucent header (`bg-[#FAF9F6]/85 backdrop-blur-md border-b border-[#E6E2DA]`) with a tactile pill role-switcher (`Client` vs. `Freelancer`) using a `framer-motion` `layoutId` sliding indicator.
* **Hero & 3D Interactive Preview:** Staggered blur-to-sharp editorial entrance paired with a 3D perspective preview (`useScroll` + `useTransform`) that flattens smoothly on scroll.
* **Job Discovery Feed (`/jobs`):** Asymmetric 2-column workspace — sticky 280px filter sidebar (`#F3F1EC` / `#FFFFFF`) on the left and structured job cards (`#FFFFFF`, `1px solid #E6E2DA`) on the right featuring a scannable metadata row, bold title, 2-line scope clamp, `#F3F1EC` skill pills, right-aligned `JetBrains Mono` budget figure, and `#046C4E` primary CTA with 150ms lift (`hover:-translate-y-0.5`).
* **Milestone Escrow Stepper (`/escrow`):** Horizontal progress bar (`Draft` -> `Funded` -> `Deliverable Submitted` -> `Released`) with emerald/amber node indicators and an immutable `#FFFFFF` audit ledger table below.
* **Architecture Suite (`/architecture`):** Smooth `layoutId` UML diagram tabs over crisp `#FFFFFF` diagram containers with subtle dot-grid backgrounds.
