---
name: Quantum Glass & Neon
colors:
  surface: '#131318'
  surface-dim: '#131318'
  surface-bright: '#39383e'
  surface-container-lowest: '#0e0e13'
  surface-container-low: '#1b1b20'
  surface-container: '#1f1f25'
  surface-container-high: '#2a292f'
  surface-container-highest: '#35343a'
  on-surface: '#e4e1e9'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e4e1e9'
  inverse-on-surface: '#303036'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#e9b3ff'
  on-secondary: '#510074'
  secondary-container: '#7d01b1'
  on-secondary-container: '#e5a9ff'
  tertiary: '#deffd6'
  on-tertiary: '#00390a'
  tertiary-container: '#59f766'
  on-tertiary-container: '#006e1c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#f6d9ff'
  secondary-fixed-dim: '#e9b3ff'
  on-secondary-fixed: '#310048'
  on-secondary-fixed-variant: '#7200a3'
  tertiary-fixed: '#70ff76'
  tertiary-fixed-dim: '#42e355'
  on-tertiary-fixed: '#002204'
  on-tertiary-fixed-variant: '#005313'
  background: '#131318'
  on-background: '#e4e1e9'
  surface-variant: '#35343a'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin: 32px
---

## Brand & Style

This design system centers on a "Quantum-Tech" aesthetic, blending the clinical precision of the pharmaceutical industry with the futuristic, decentralized energy of Web3. The personality is authoritative yet innovative—evoking deep trust through high-tech visual cues and immutable data transparency.

The style leverages **Glassmorphism** as its core structural element, using translucent layers to represent the clarity of the supply chain. This is paired with an **Immersive 3D** approach, where deep background gradients and light-refracting surfaces create a sense of vast digital space. The interface should feel like a high-end laboratory HUD (Heads-Up Display) from the near future, prioritizing data density without sacrificing elegance.

## Colors

The palette is rooted in a "Deep Space" neutral base to ensure maximum contrast for vibrant neon accents. 

- **Primary (Electric Blue):** Used for primary actions and data highlights. Represents connectivity and the "Trust" in PharmaTrust.
- **Secondary (Vibrant Purple):** Used for secondary interactions and brand flourishes. Evokes the "Quantum" and cutting-edge nature of the blockchain.
- **Tertiary (Neon Green):** Reserved for "Secure" or "Verified" status indicators, echoing clinical safety.
- **Backgrounds:** A rich, midnight-black neutral base (`#0A0A0F`) serves as the canvas, allowing the blurred glass panels to appear as if they are floating in a dark environment.

## Typography

This design system utilizes a high-contrast typographic pairing. **Space Grotesk** provides a technical, geometric feel for headlines and labels, reinforcing the high-tech, futuristic theme. Its distinct glyphs lend a "hacker-aesthetic" credibility to the Web3 brand.

For readability in complex data sets and descriptions, **Manrope** is used as the body typeface. It is a modern, balanced sans-serif that remains highly legible against dark, glass-textured backgrounds. Large headlines should use tight letter-spacing to feel impactful, while technical labels should be uppercase with generous tracking to mimic instrumentation readouts.

## Layout & Spacing

The layout utilizes a **12-column fluid grid** for desktop, allowing for expansive dashboard views. A 4-column system is used for mobile. 

The spacing rhythm is based on an **8px linear scale**, ensuring mathematical harmony across all components. High-tech layouts should favor "breathing room" (the `lg` and `xl` tokens) between major sections to prevent the interface from feeling cluttered, while keeping related data points tight (the `sm` and `xs` tokens) to maintain the HUD feel.

## Elevation & Depth

Depth is achieved through **Glassmorphism** and colored light leaks rather than traditional shadows. 

1.  **The Canvas:** The deepest layer is a dark gradient background with occasional "blobs" of blurred primary and secondary colors.
2.  **The Glass Layer:** Elevated panels use a semi-transparent background (approx. 10% white opacity) with a high `backdrop-filter: blur(20px)`.
3.  **The Inner Stroke:** To define edges, every glass panel must have a subtle, 1px top-and-left white border at 20% opacity to simulate light hitting the edge of the glass.
4.  **The Glow:** Active or "Quantum" state elements use a soft outer glow (drop-shadow) using the primary or secondary color at low opacity to suggest they are light sources.

## Shapes

The design system uses a **Rounded** shape language to balance the technical "sharpness" of the typography. While the logic is futuristic and cold, the UI remains approachable and ergonomic. 

- Standard components (Buttons, Inputs) use the **base roundedness (0.5rem)**.
- Larger containers and Glass Panels use **rounded-lg (1rem)**.
- Interactive chips and specialized pill buttons use **rounded-xl (1.5rem)** to differentiate them from static containers.

## Components

- **Buttons:** Primary buttons feature a solid-to-gradient fill (Primary to Secondary) with high-contrast white text. Secondary buttons are "Ghost" style with the 1px light-refracting border and a hover glow effect.
- **Glass Cards:** The fundamental container. Always includes a backdrop blur and the 1px inner stroke. Used for data visualization and product tracking.
- **Status Chips:** Small, pill-shaped elements with a subtle background tint and a high-intensity "pulsing" dot in the tertiary (green) color to indicate real-time blockchain verification.
- **Input Fields:** Dark, recessed backgrounds with a bright primary-color bottom-border that glows when focused. 
- **Data Nodes:** A custom component representing a block in the chain—a small glass square with a mono-spaced ID label, connected to others by thin, glowing electric-blue lines.
- **Quantum Progress Bar:** A thin bar using a linear gradient that "flows" or animates to show background sync or transaction confirmation.