# Design System Master File — AURA DENTAL ATELIER (Premium Dental Experience)

> **SOURCE OF TRUTH:** Synthesized via `ui-ux-pro-max` (Variance 6/10 Editorial Asymmetric, Motion 6/10 Refined Microinteractions, Density 3/10 Spacious Luxury Wellness) calibrated to the **PREMIUM DENTAL EXPERIENCE** brief.

---

**Project:** AURA DENTAL ATELIER · ODONTOLOGÍA AVANZADA & WELLNESS DENTAL
**Category:** Luxury Private Dental Clinic / Aesthetic & Restorative Dentistry
**Aesthetic:** Warm Architectural Minimalist · Wellness Boutique · Editorial Serif + Clean Sans

---

## 1. Global Color Tokens (WCAG 2.2 AA/AAA Verified)

| Role | Hex | CSS Variable | Contrast vs `#FAF9F6` | Usage |
|------|-----|--------------|-----------------------|-------|
| **Warm Alabaster (Bg Primary)** | `#FAF9F6` | `--color-bg` | 1:1 | Main canvas, serene warmth (never sterile hospital white) |
| **Soft Linen Beige (Bg Surface)** | `#EDE8DF` | `--color-surface` | 1.18:1 | Editorial cards, trust strip, architectural frames |
| **Elevated Ivory (Card Surface)** | `#FFFFFF` | `--color-card` | 1.04:1 | Interactive treatment cards, floating diagnostic badges |
| **Sage Botanical (Brand Accent)** | `#87988A` | `--color-sage` | 2.85:1 (Decorative / Large UI) | Borders, subtle tags, calm wellness accents, secondary badges |
| **Deep Forest Pine (Primary CTA)** | `#263D35` | `--color-forest` | **11.4:1 (AAA)** | Primary buttons, high-impact conversion section, focus rings |
| **Anthracite Charcoal (Text Primary)** | `#252725` | `--color-fg` | **14.6:1 (AAA)** | Primary serif headlines, body copy, navigation |
| **Slate Olive (Text Secondary)** | `#4A524D` | `--color-fg-muted` | **7.6:1 (AAA)** | Editorial descriptions, treatment details, captions |
| **Clinical Crimson (Error State)** | `#B42318` | `--color-error` | **6.4:1 (AA)** | Form error summary, inline validation messages |

---

## 2. Typography System (`ui-ux-pro-max` Luxury Editorial Pairing)

- **Headlines (Serif Elegante y Moderna):** `'Cormorant Garamond'`, `'Playfair Display'`, serif — weights 500, 600, 700, plus italic accents for emotional resonance.
- **Body & UI (Sans-Serif Limpia y Minimalista):** `'Plus Jakarta Sans'`, `'Inter'`, sans-serif — weights 300, 400, 500, 600 for effortless clinical readability.
- **Index & Metadata:** `'Plus Jakarta Sans'` uppercase with `0.16em–0.22em` tracking for treatment numbering (`01 — 08`) and architectural tags.

---

## 3. Layout, Radius & Shadow Architecture

- **Spacious Density (3/10):** Generous whitespace (`py-20` to `py-32`), balanced asymmetrical 12-column grids.
- **Soft Architectural Radii:** `rounded-2xl` (`16px`) and `rounded-3xl` (`24px`) on photography frames and interactive cards; `rounded-full` on pill buttons and badges.
- **Whisper-Soft Shadows:** `0 12px 32px -12px rgba(38, 61, 53, 0.08)` for cards, elevating to `0 20px 44px -12px rgba(38, 61, 53, 0.14)` on hover without shifting layout bounds.
- **Scroll Offset:** `scroll-padding-top: 6rem` so sticky navigation never obscures focused elements (WCAG 2.2 AA `focus-not-obscured`).

---

## 4. Ethical & Clinical Integrity Rules

- **Zero Invented Claims:** No fabricated certifications, years of experience, patient counts, false reviews, or fake street addresses/phone numbers presented as real. All demonstration profiles, sample reviews, and placeholder NAP data are transparently labeled (`[Datos de demostración configurables]`).
- **Privacy-First Form:** Requests only essential scheduling details (Name, Phone, Email, Treatment of interest, Preferred date, Optional message, Privacy consent + honeypot spam protection)—never sensitive clinical history.
