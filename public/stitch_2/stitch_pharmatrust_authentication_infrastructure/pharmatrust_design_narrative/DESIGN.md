---
name: PharmaTrust Design Narrative
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#43474f'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#737780'
  outline-variant: '#c3c6d1'
  surface-tint: '#3a5f94'
  primary: '#001e40'
  on-primary: '#ffffff'
  primary-container: '#003366'
  on-primary-container: '#799dd6'
  inverse-primary: '#a7c8ff'
  secondary: '#006a6a'
  on-secondary: '#ffffff'
  secondary-container: '#90efef'
  on-secondary-container: '#006e6e'
  tertiary: '#1b1f1f'
  on-tertiary: '#ffffff'
  tertiary-container: '#303434'
  on-tertiary-container: '#999c9c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d5e3ff'
  primary-fixed-dim: '#a7c8ff'
  on-primary-fixed: '#001b3c'
  on-primary-fixed-variant: '#1f477b'
  secondary-fixed: '#93f2f2'
  secondary-fixed-dim: '#76d6d5'
  on-secondary-fixed: '#002020'
  on-secondary-fixed-variant: '#004f4f'
  tertiary-fixed: '#e0e3e2'
  tertiary-fixed-dim: '#c4c7c6'
  on-tertiary-fixed: '#181c1c'
  on-tertiary-fixed-variant: '#434847'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  h1:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
  technical-hash:
    fontFamily: ui-monospace
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  gutter: 24px
  margin: 32px
---

## Brand & Style

The brand personality is rooted in the concept of **Immutable Integrity**. This design system conveys absolute reliability and clinical precision, catering to a dual audience of pharmaceutical logistics professionals and end-user consumers. The emotional response is one of security, "proof of truth," and professional calm.

The visual style follows a **Corporate / Modern** aesthetic. It prioritizes clarity and high-fidelity execution, utilizing a structured information architecture that feels institutional yet technologically advanced. The interface utilizes subtle grid patterns and data-driven iconography to reinforce the blockchain infrastructure without overwhelming the user with complexity.

## Colors

The palette is anchored by **Deep Trust Blue**, symbolizing authority and institutional stability. **Secure Teal** acts as a technical bridge, used for interactive elements and blockchain-specific indicators. 

**Clean Slate Gray** and **Pharmaceutical White** provide the clinical canvas, ensuring the interface feels airy and sterile. Semantic colors are strictly reserved for status validation:
- **Success Green**: Indicates a verified authentic product.
- **Warning Amber**: Flags suspicious supply chain deviations or pending audits.
- **Danger Red**: Signals a counterfeit alert or an immediate product recall.

## Typography

This design system uses **Inter** as the primary typeface for its exceptional legibility and neutral, systematic character. It ensures that complex pharmaceutical data and dosage information remain readable across all device sizes.

A **Monospace** stack is employed specifically for blockchain hashes, serial numbers, and batch IDs. This stylistic choice emphasizes technical accuracy and allows for easy character differentiation (e.g., distinguishing "0" from "O"), which is critical in authentication workflows.

## Layout & Spacing

The design system utilizes a **Fixed Grid** model for desktop dashboards to maintain a consistent density for data-heavy views, transitioning to a **Fluid Grid** for mobile validation portals.

- **Desktop**: 12-column grid with a 1200px max-width, 24px gutters, and 32px side margins.
- **Mobile**: Single-column layout with 16px side margins to prioritize vertical scanning of authentication results.
- **Rhythm**: A strict 4px/8px baseline grid ensures vertical alignment of text and UI components, promoting a sense of organized precision.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and **Low-Contrast Outlines** rather than aggressive shadows. 

- **Surface Levels**: The base background uses Clean Slate Gray, while primary content containers use Pharmaceutical White. 
- **Borders**: Sections are defined by 1px borders in a slightly darker gray tint (#E2E8F0) to create a sense of "clinical compartments."
- **Shadows**: When used, shadows are extremely diffused (e.g., `0 4px 12px rgba(0, 51, 102, 0.05)`), adding just enough depth to indicate interactive cards or modal overlays without breaking the clean, flat aesthetic.

## Shapes

The design system adopts a **Soft** shape language. Elements use a 0.25rem (4px) base radius. This subtle rounding softens the clinical atmosphere to make it more approachable for consumers while maintaining the professional structure required for enterprise software. 

Circular shapes are used exclusively for user avatars and "status dots" within blockchain tracking nodes to provide visual variety against the rectangular grid system.

## Components

- **Buttons**: Primary buttons use the Deep Trust Blue with white text. Secondary buttons utilize a teal outline. "Verify" actions may use a Secure Teal background to distinguish them from standard navigation.
- **Chips & Tags**: Essential for status display. Verified products use a "Success Green" pill with low-opacity background tint and high-contrast text. Serialized data is displayed in Monospace-font chips.
- **Input Fields**: Feature a 1px border and a distinct teal focus state. Placeholder text should be descriptive (e.g., "Scan or enter 16-digit SKU").
- **Cards**: The primary vessel for batch information. Cards should feature a header section with a subtle bottom border and use the 4px roundedness.
- **Blockchain Timeline**: A custom vertical list component representing the chain of custody. Each node should be a "Status Dot" connected by a dashed 1px line, indicating the path from manufacturer to end consumer.
- **Data Tables**: High-density tables with alternating row highlights (Zebra striping) using the Clean Slate Gray for maximum readability of large data sets.