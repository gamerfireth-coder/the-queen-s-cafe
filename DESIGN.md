# Design Brief

## Context & Purpose
Premium restaurant showcase landing page for The Queen's Cafe in Dehradun — editorial editorial luxury positioning, warm and trustworthy tone, mobile-first responsive.

## Tone & Differentiation
Refined boutique cafe aesthetic, warm but sophisticated (not rustic cliché). Editorial grid layouts with intentional depth. Gold accent restraint on interactive elements only. Smooth entrance animations and micro-interactions.

## Color Palette (OKLCH)

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| background | 0.975 0.01 60 | 0.18 0.01 40 | Page backgrounds, card surfaces |
| foreground | 0.25 0.02 40 | 0.92 0.01 60 | Body text, primary content |
| primary | 0.42 0.11 40 | 0.7 0.12 50 | Warm brown, navigation, hero accents |
| accent | 0.65 0.15 55 | 0.75 0.14 55 | Gold highlights, active states, CTAs |
| secondary | 0.88 0.04 50 | 0.35 0.03 40 | Subtle backgrounds, secondary actions |
| muted | 0.92 0.02 55 | 0.35 0.03 40 | Disabled states, tertiary text |
| border | 0.88 0.02 50 | 0.32 0.01 40 | Dividers, input borders |

## Typography
**Display**: Lora (serif, 400/700) — elegant headings, premium feel, section titles  
**Body**: PlusJakartaSans (sans-serif, 400/700) — accessible, clean body text, UI controls  
**Mono**: System monospace — technical content (fallback)

## Elevation & Depth
- **Card shadow**: 0 4px 12px rgba(0,0,0,0.08) — subtle lift on cards
- **Elevated shadow**: 0 12px 32px rgba(0,0,0,0.12) — modals, overlays
- **Layering**: Card surfaces above backgrounds via gentle shadows; footer/header with distinct primary color

## Structural Zones

| Zone | Light Background | Dark Background | Treatment |
|------|-----------------|-----------------|-----------|
| Header/Nav | primary (0.42 0.11 40) | primary (0.7 0.12 50) | Warm brown bar, cream text |
| Hero | background (cream) | background (dark) | Full bleed or gradient overlay on image |
| Content sections | background (cream) | background (dark) | Card-based, alternating muted/background |
| Footer | primary (0.42 0.11 40) | primary (0.7 0.12 50) | Matches header, centered aligned |

## Spacing & Rhythm
Mobile-first: 16px base unit. Sections: 48px (mobile), 64px (desktop). Cards: 12px padding (mobile), 16px (desktop). Text: 1.5–1.75 line-height for readability.

## Component Patterns
Buttons: primary (warm brown) for CTAs, accent gold on hover. Cards with shadow-card utility. Form inputs with border-border, subtle muted background. Smooth transitions on all interactive states (0.3s cubic-bezier).

## Motion & Animations
Entrance: fade-in-up (0.6s) on section visibility. Micro-interactions: 0.3s smooth transitions on hover/focus. Scroll-driven: intersection observer for fade-in timing. No jarring motion; emphasis on elegance.

## Constraints
- No generic blues or purples; warm palette only
- Gold (accent) sparingly — highlights, active states, primary CTAs only
- Serif headings paired consistently with sans-serif body
- Card-based layouts maintain visual hierarchy via shadows, not color alone
- Images sourced exclusively from Google Reviews (user-uploaded, authentic)

## Signature Detail
Warm brown header/footer with cream foreground creates a "frame" effect around content. Gold accent touches on interactive elements (buttons, links) provide premium micro-moments. Fade-in-up entrance animations on scroll create editorial flow.
