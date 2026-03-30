# Design System Strategy: The Kinetic Architect

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Kinetic Architect."** We are not building a static website; we are constructing a high-frequency digital environment that reflects Carlos Janobe’s role as a master of conversion and scale. 

To move beyond the "template" look, this system rejects the rigid, boxy constraints of traditional web design. Instead, it utilizes **intentional asymmetry** and **modular depth**. By overlapping high-tech glass containers with oversized, editorial typography, we create a sense of forward momentum. The layout should feel like a sophisticated HUD (Heads-Up Display) for a future-builder—clean, high-performance, and undeniably impactful.

## 2. Colors: Tonal Depth & The "No-Line" Rule
The palette is rooted in `background: #0e0e10`. We achieve sophistication through luminance and transparency, not borders.

*   **The "No-Line" Rule:** 1px solid borders are strictly prohibited for sectioning. To separate the Hero from the "Process" section, transition from `surface` (#0e0e10) to `surface_container_low` (#131316). Use the Spacing Scale (16 or 20) to let the color shift breathe.
*   **Surface Hierarchy:** 
    *   **Base:** `surface` (#0e0e10)
    *   **Nested Cards:** `surface_container` (#19191c)
    *   **High-Priority Interactive Elements:** `surface_container_highest` (#262529)
*   **The "Glass & Gradient" Rule:** Floating UI elements must use a background of `surface_variant` at 40% opacity with a `backdrop-blur` of 20px. 
*   **Signature Textures:** For primary CTAs, use a linear gradient: `primary` (#84adff) to `primary_dim` (#0070ea) at a 135-degree angle. This adds a "liquid metal" soul to the "Electric Blue" theme.

## 3. Typography: High-Tech Editorial
We pair the technical precision of **Space Grotesk** with the approachable clarity of **Manrope**.

*   **Display-LG (Space Grotesk):** Reserved for the "Conversion Statement." Use tight letter-spacing (-0.04em) to create an authoritative, "Impactful" block of text.
*   **Headline-MD (Space Grotesk):** Use for section titles. Pair these with a `secondary` (#bf81ff) accent color to guide the eye through the modular structure.
*   **Body-LG (Manrope):** Use for storytelling. Ensure a line-height of 1.6 to maintain the "Professional" and "Scalable" feel.
*   **Label-MD (Manrope):** All-caps with 0.1em tracking. Use for eyebrow titles (e.g., "METHODOLOGY") to provide a futuristic, data-driven aesthetic.

## 4. Elevation & Depth
In this design system, depth is a physics-based concept, not a stylistic choice.

*   **The Layering Principle:** To create a "Scalable" feel, stack `surface_container_lowest` cards on top of `surface_container_low` sections. This creates a natural, "carved-out" look.
*   **Ambient Shadows:** For high-conversion modals or floating navs, use a shadow: `0px 24px 48px rgba(132, 173, 255, 0.08)`. The blue tint in the shadow makes the element feel like it is emitting light onto the dark surface.
*   **The "Ghost Border" Fallback:** If a container requires definition against a similar background, use `outline_variant` (#48474a) at 15% opacity. It should be felt, not seen.
*   **Glow Accents:** Use "Radial Orbs" of `secondary_container` (#7701d0) at 10% opacity behind major components to create a sense of "Innovation" and energy bleeding through the dark space.

## 5. Components

*   **Buttons:**
    *   **Primary:** Gradient (`primary` to `primary_dim`), `rounded-md`, white text (`on_primary_fixed`). No shadow; use a subtle `0.5px` Ghost Border in `primary_fixed`.
    *   **Secondary:** Ghost style. Transparent background, `outline` border at 30% opacity, `primary` text.
*   **Glass Cards:**
    *   Used for "Services" or "Testimonials." Use `surface_variant` at 20% opacity. Forbid divider lines; separate internal card content using `spacing-4` (1.4rem).
*   **Input Fields:**
    *   Background: `surface_container_highest`. 
    *   Focus state: Border shifts to `tertiary` (#99f7ff) with a 2px outer "aura" glow.
*   **Chips:**
    *   Use `secondary_container` with `on_secondary_container` text for tags like "High Performance" or "Strategic Growth." Shape: `rounded-full`.
*   **The "Conversion Meter" (Custom Component):**
    *   A modular progress bar or data visualization using `tertiary` (#99f7ff) to represent "The Conversor" identity. Use thin 2px lines and no containers.

## 6. Do's and Don'ts

### Do:
*   **Do** use asymmetrical spacing. A 7rem (`spacing-20`) gap on the left and a 4rem (`spacing-12`) gap on the right can create a dynamic, editorial feel.
*   **Do** use `tertiary` (#99f7ff) for micro-interactions (hover states, small icons) to provide that "Electric" high-tech spark.
*   **Do** ensure all text on `secondary_container` meets AA accessibility standards by using `on_secondary_container`.

### Don't:
*   **Don't** use pure white (#FFFFFF) for body text. Use `on_surface_variant` (#adaaad) for secondary info to keep the dark-mode "vibe" premium and easy on the eyes.
*   **Don't** use standard 90-degree grids. Let images or background blurs bleed off the edge of the canvas to imply "Scalability."
*   **Don't** use heavy drop shadows. If an element isn't popping, increase the `surface_container` tier rather than adding a black shadow.