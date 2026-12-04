---
version: alpha
name: Balam
description: Calm, high-contrast tools for a math class in Honduras. Cream surfaces, navy text, one amber action color, Maya-inspired chamfered buttons. Built from tokens/balam.tokens.json for Google Stitch; the JSON file is the source of truth.
colors:
  navy: "#1B3A6B"
  navy-soft: "#B9CCE6"
  navy-pale: "#D5E1F0"
  amber: "#E89030"
  amber-dark: "#9A5410"
  amber-pale: "#FBE4C6"
  cream: "#F7F3E6"
  cream-dark: "#EFE8D4"
  white: "#FFFFFF"
  maya: "#1A7088"
  maya-pale: "#D1E7ED"
  green: "#2A7556"
  green-pale: "#E3F0E9"
  pink: "#A8406B"
  pink-pale: "#FBEAF0"
  brown: "#7A4E32"
  gray-line: "#D3D1C7"
  gray-text: "#5F5E5A"
  ink: "#3D3C38"
  text:
    primary: "#1B3A6B"
    body: "#3D3C38"
    secondary: "#5F5E5A"
    on-header: "#F7F3E6"
  surface:
    primary: "#F7F3E6"
    secondary: "#EFE8D4"
    raised: "#FFFFFF"
    header: "#1B3A6B"
  status:
    reviewed: "#2A7556"
    reviewed-background: "#E3F0E9"
    needs-fixing: "#A8406B"
    needs-fixing-background: "#FBEAF0"
    not-reviewed: "#1A7088"
    pending: "#9A5410"
    pending-background: "#FBE4C6"
    future: "#5F5E5A"
typography:
  title:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
  label-large:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-bold:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
  label:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
rounded:
  md: 12px
  full: 9999px
  chamfer: 8px
spacing:
  xs: 4px
  sm: 8px
  row: 12px
  elements: 16px
  groups: 24px
  screen: 24px
  xl: 32px
  control: 52px
  icon: 24px
  avatar: 46px
components:
  top-bar:
    backgroundColor: "{colors.surface.header}"
    textColor: "{colors.text.on-header}"
    typography: "{typography.title}"
    borderBottom: 4px solid {colors.amber}
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.navy}"
    borderColor: "{colors.amber-dark}"
    typography: "{typography.label-large}"
    height: "{spacing.control}"
    corners: chamfered 8px (cut diagonally, not rounded)
  button-secondary:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.navy}"
    borderColor: "{colors.navy}"
    typography: "{typography.label-large}"
    height: "{spacing.control}"
    corners: chamfered 8px
  text-action:
    textColor: "{colors.maya}"
    typography: "{typography.body-bold}"
  card:
    backgroundColor: "{colors.surface.raised}"
    borderColor: "{colors.gray-line}"
    rounded: "{rounded.md}"
  list-row:
    backgroundColor: "{colors.surface.primary}"
    selectedBackground: "{colors.navy-soft}"
    divider: "{colors.gray-line}"
    minHeight: 72px
  avatar:
    size: "{spacing.avatar}"
    rounded: "{rounded.full}"
    typography: "{typography.body-bold}"
    variants: "#D5E1F0/#1B3A6B, #D1E7ED/#11505F, #E2D1AC/#7A4E32, #FBE4C6/#9A5410, #FBEAF0/#812F53"
  nav-bar:
    backgroundColor: "{colors.surface.primary}"
    activeColor: "{colors.navy}"
    activeIndicator: "{colors.navy-soft}"
    inactiveColor: "{colors.gray-text}"
    borderTop: 1px solid {colors.gray-line}
  status-reviewed:
    textColor: "{colors.status.reviewed}"
    backgroundColor: "{colors.status.reviewed-background}"
  status-needs-fixing:
    textColor: "{colors.status.needs-fixing}"
    backgroundColor: "{colors.status.needs-fixing-background}"
  status-pending:
    textColor: "{colors.status.pending}"
    backgroundColor: "{colors.status.pending-background}"
  status-not-reviewed:
    textColor: "{colors.status.not-reviewed}"
---

# Balam design system

## Overview

Balam is a free web app for a public-school math class in Honduras. It is used on
basic Android phones (360 × 800 px, LCD), often with one hand and in rooms with
natural light. The style is calm and utilitarian: cream backgrounds, navy text,
a single warm amber for the main action, and a small Maya touch in the
chamfered (diagonally cut) corners of buttons. No decoration, illustrations or
gradients on work screens. All interface text is Spanish.

Low cognitive load comes first: one task per screen, the most important thing
first, short everyday words, familiar Android patterns (like WhatsApp).

## Colors

- **Navy** is the identity: top bar background, titles, primary text and
  active icons.
- **Cream** is the screen background; **white** is only for raised cards.
- **Amber** is reserved for the one main action on a screen and for the thin
  strip under the top bar. Never use it for status.
- **Status colors** mean the same thing in the families' and the teacher's
  apps: green = reviewed / right, deep pink = needs fixing / wrong, teal =
  done but not reviewed, brown on pale amber = pending, gray = future.
  Always pair a status color with an icon or a word, never color alone.
- Text contrast is at least 4.5:1 on every background.

## Typography

One family, Atkinson Hyperlegible Next, designed for legibility. Only two
weights: 400 and 700. Body text is never smaller than 16 px; 14 px is only for
secondary labels.

## Layout

Phone first: a 360 px wide frame, 24 px screen margins, 24 px between groups,
16 px between elements, 12 px between list rows. Main actions sit at the
bottom, within thumb reach; the top of the screen is for information. Every
tappable element is at least 48 px tall (controls are 52 px).

## Elevation & Depth

Almost flat. Raised cards use a white surface and a 1 px gray-line border
instead of shadows.

## Shapes

Cards and fields: 12 px rounded corners. Avatars: full circles. Buttons: 8 px
chamfered corners (cut at 45°), never pill-shaped.

## Components

- **Top bar:** navy background, cream title, a 4 px amber strip at the bottom.
- **Primary button:** full width, amber with navy text and a darker amber
  border, chamfered corners. One per screen at most.
- **Secondary button:** cream with navy border and text, chamfered.
- **Text action:** teal, bold, no underline (e.g. "Ver paso a paso").
- **List row:** like a WhatsApp chat row: 46 px avatar with initials on the
  left, bold name, one secondary line, divider starting after the avatar.
  The open row uses the soft navy selection background.
- **Bottom navigation:** four items with icon and label; the active one is
  navy with a soft navy pill behind the icon.
- **Status tag:** small label with icon and word, colored text on its pale
  background.

## Do's and Don'ts

- Do keep one main (amber) action per screen.
- Do use the same status colors in every screen.
- Don't use shadows, gradients, illustrations or emoji on work screens.
- Don't round buttons into pills; keep the chamfer.
- Don't show color without a word or icon.
- Don't add elements the screen description does not ask for.
