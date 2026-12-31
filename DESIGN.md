---
name: Divine Afolayan Portfolio
description: A dark, ruled work ledger for a backend engineering portfolio.
colors:
  ground: "#0b100f"
  surface: "#111916"
  surface-raised: "#17211c"
  ink: "#e5ece7"
  muted: "#a6b3aa"
  quiet: "#77867d"
  green: "#a1e3b0"
  green-deep: "#5dba7e"
  amber: "#f0bd68"
  line: "#344239"
typography:
  display:
    fontFamily: "DM Mono, SFMono-Regular, Consolas, monospace"
    fontSize: "clamp(3.05rem, 6vw, 5.25rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.09em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.065em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  label:
    fontFamily: "DM Mono, SFMono-Regular, Consolas, monospace"
    fontSize: "0.68rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.04em"
rounded:
  none: "0px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2rem"
components:
  primary-action:
    backgroundColor: "{colors.green}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.95rem"
    height: "46px"
  ledger-surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(1.6rem, 5vw, 3.5rem)"
---

# Design System: Divine Afolayan Portfolio

## Overview
**Creative North Star: "Workshop Ledger"**

The page reads as one continuous work register: the profile and projects sit in adjoining ruled surfaces, followed by similarly indexed sections. Its dark green-black ground and pale text keep the information field calm, while green marks actions and amber marks entry numbers.

Fixed-width labels and commands provide the terminal character; Manrope carries longer reading and large section statements. Motion enters as a paced sequence for the opening record and restrained reveals for later sections. Content remains readable when reduced motion is requested.

**Key Characteristics:**
- Dark green-black field with layered work surfaces.
- Fine rules and numbered rows establish a ledger rhythm.
- Monospace commands and state marks sit beside readable sans-serif prose.

## Colors
The palette stays close to black and green-gray, using green for active affordances and amber for indexed markers.

### Primary
- **Ground** (#0b100f): Page background and header.
- **Work Surface** (#111916): Main record panels and portrait backing.
- **Raised Surface** (#17211c): Available as a raised dark layer; use sparingly.
- **Ledger Ink** (#e5ece7): Primary headings and project names.
- **Muted Ink** (#a6b3aa): Supporting copy and secondary navigation.
- **Quiet Ink** (#77867d): Metadata and low-priority indices.
- **Register Green** (#a1e3b0): Primary action fill, active links, and cursor.
- **Deep Green** (#5dba7e): Borders and availability state.
- **Index Amber** (#f0bd68): Row numbers and small category markers.
- **Rule Line** (#344239): Structural borders and dividers.

### Named Rules
**The State Mark Rule.** Green identifies actions or active states; amber identifies indexed items. Keep these accents small against the dark field.

## Typography
**Display / Body / Label-Mono Fonts:** DM Mono with SFMono-Regular and Consolas fallbacks for display and labels; Manrope with sans-serif fallback for body and most section headings. The fixed-width face gives the ledger its working notation, while Manrope keeps paragraph copy open and readable.

### Hierarchy
- **Display** (500, responsive 3.05–5.25rem, 1.04 line height, -0.09em tracking): Hero name, in DM Mono.
- **Headline** (600, responsive 2.25–4.5rem, 1.05 line height, -0.065em tracking): Large section titles, in Manrope.
- **Title** (500–600, roughly 1.2–1.6rem, tight negative tracking): Register and project titles.
- **Body** (400, commonly 0.83–0.95rem, 1.7 line height): Descriptions and section summaries, in Manrope.
- **Label** (400, commonly 0.55–0.75rem, compact line height, slight positive tracking): Navigation, metadata, indices, and actions, in DM Mono.

## Layout
Use a centered page width capped at 1240px. The opening record divides into profile and project-register columns; subsequent sections use ruled rows, modest grids, and generous vertical section spacing (typically 5–8.25rem). The desktop navigation uses a three-part grid. At 900px the page narrows to a 760px cap and navigation becomes a menu; at 640px the opening spread stacks, and at 370px the portrait and copy stack. Common content gutters are 2rem on wide screens, 1.5rem below 900px, and 1rem below 640px.

## Elevation & Depth
The system is flat and structural: surfaces are separated by tonal shifts and 1px rules, without card shadows. The availability indicator has a small green halo (0 0 0 3px rgba(93, 186, 126, .12)); keep that glow tied to the status dot.

## Shapes
Panels, controls, portrait frame, and brand mark use square corners. Thin green or ledger-line borders define edges. Rows can shift 4px and gain a translucent green wash on hover or keyboard focus.

## Components
**Navigation.** A compact command strip uses a bordered header, square DA mark, muted monospace links, and green contact action. Below 900px the links move into a square bordered toggle and a surface-colored dropdown. Links brighten green on hover; keyboard focus uses the shared amber outline.

**Primary action.** A square green-filled link carries a compact monospace label and arrow. It has a 46px minimum height and tight horizontal padding; hover makes the fill transparent and the text green. Quiet companion links remain muted until hover.

**Project register row.** The opening register uses a numbered grid row with title, optional stack, and arrow. Fine separators divide entries; hover or focus applies a subtle green wash and a 4px horizontal shift.

**Project entry.** The full project list uses an amber index, Manrope title and description, green technology labels, and a green repository action. Entries are separated by soft rules and collapse to two columns on narrow screens.

**Ledger panel.** Profile and contact panels use the work-surface fill, square outline, and internal ruled dividers. Keep padding responsive, with the profile and register sharing a central dividing rule on wide screens.

## Do's and Don'ts
### Do:
- **Do** use the dark ground (#0b100f), work surface (#111916), and ledger ink (#e5ece7) as the page's base contrast.
- **Do** reserve register green (#a1e3b0) for active links and primary actions, and index amber (#f0bd68) for indexed markers.
- **Do** use 1px rules and square edges to structure panels and rows.
- **Do** use DM Mono for compact labels and commands, with Manrope for prose.

### Don't:
- **Don't** add rounded card silhouettes or shadow-heavy elevation; the shipped surfaces rely on square outlines and tonal layering.
- **Don't** use green and amber as large competing fills; both are small state and index accents in the build.
