---
name: Yousif Al-Anbaki Portfolio
description: A builder's portfolio printed as courier waybills, with white thermal labels on corrugated kraft.
colors:
  kraft: "#b8895a"
  kraft-deep: "#8c6339"
  kraft-ink: "#2b1e10"
  label: "#f5f5f1"
  ink: "#141414"
  rule: "#141414"
  priority: "#f2e230"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 11vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 72"
  body:
    fontFamily: "Martian Mono Variable, Martian Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 100"
  caption:
    fontFamily: "Martian Mono Variable, Martian Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
    fontVariation: "'wdth' 112.5"
  label:
    fontFamily: "Martian Mono Variable, Martian Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: "0.025em"
    fontVariation: "'wdth' 100"
rounded:
  none: "0px"
  notch: "8px"
spacing:
  gutter: "16px"
  gutter-md: "40px"
  label-inset: "20px"
  label-inset-md: "40px"
  field: "16px"
  stub: "20px"
  action-gap: "12px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.label}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "{colors.label}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  status-sticker:
    backgroundColor: "{colors.priority}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
  label-surface:
    backgroundColor: "{colors.label}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
---

# Design System: Yousif Al-Anbaki Portfolio

## Overview

**Creative North Star: "The Waybill"**

The page is a shipping box. Corrugated kraft is the ground, and every piece of content is a white thermal-print label stuck onto it: black thermal ink, hairline rules between fields, field captions in a widened mono, and an intro line printed the way courier service codes are printed, in huge condensed heavy caps. The name sits smaller, in the profile block beside an ID-style photo, so it never dominates the page. The site reads like a parcel's paperwork because the claim it makes is the same one a waybill makes: every field is real, and the status is true.

Density is label density. Fields sit in a strict two-column caption/value grid on one mono character size; hierarchy comes from width, weight and case, not from a ramp of sizes. Colour is almost entirely kraft, paper white and black ink. One fluorescent priority-yellow sticker exists, and it means one thing: this is active or in progress.

Depth is physical and quiet. Labels lift off the kraft with a tight paper drop shadow that has a real offset and a small blur and follows every die-cut edge; stickers sit a little proud of the label and peel up under the pointer. Nothing is a brutalist block shadow, nothing is rounded except the die-cut notches of the tear-off stub (and the cursor), and nothing glows except the cursor.

**Key Characteristics:**
- Corrugated kraft ground with soft vertical flutes; white labels as the only content surfaces.
- One condensed heavy display face (Archivo, wdth 72%, weight 900) for names and section codes.
- One mono (Martian Mono) for every data field, caption and action, all at the same size.
- Captions are distinguished by width (wdth 112.5%) and uppercase, never by a lighter colour or smaller size.
- Priority yellow marks the active or in-progress state and nothing else.
- Square corners throughout; paper shadows with offset plus blur; perforated tear-off stub for actions, with real die-cut notches the ground shows through.

## Colors

A cardboard-and-paper palette: warm kraft ground, near-white label stock, flat black thermal ink, and one fluorescent sticker.

### Primary
- **Thermal Ink** (#141414): All text on labels, the primary button fill, the focus outline, and the caret. Flat black with no hue; thermal printers have one ink.
- **Label Rule** (#141414): Same ink as text, kept as its own token for field rules (1px), the major rule under the name (1.5px), and the dashed perforation (1.5px).

### Secondary
- **Priority Yellow** (#f2e230): The fluorescent "priority" sticker. Fills the status sticker on active or in-progress items and the text-selection highlight. Ink on it reads at 13.8:1.

### Neutral
- **Label Stock** (#f5f5f1): The thermal label paper. Every content surface, the secondary button fill, and the primary button's text.
- **Kraft** (#b8895a): The page ground. It shows through the stub's die-cut notches, which are true cutouts in the label, never kraft-coloured discs.
- **Kraft Deep** (#8c6339): The shadowed side of the corrugation flutes, used only at 12% in the ground's repeating flute gradient.
- **Kraft Ink** (#2b1e10): Text set directly on kraft (the body default) and the tint of the label shadow. Reads at 5.2:1 on kraft.

### Named Rules
**The Priority Sticker Rule.** Priority yellow marks the active or in-progress state only (for example "In progress" on Football Insights or the site itself). The text-selection highlight is the one other use. It is never a decorative accent, a hover colour, or a section fill.

**The One Ink Rule.** Label text is a single ink (#141414). There is no muted or grey text tier; captions use the same ink as their values and step back through width and case instead.

## Typography

**Display Font:** Archivo Variable (with Archivo, ui-sans-serif, system-ui), self-hosted via @fontsource-variable/archivo with the wdth axis
**Body Font:** Martian Mono Variable (with Martian Mono, ui-monospace), self-hosted via @fontsource-variable/martian-mono with the wdth axis
**Label/Mono Font:** Martian Mono, the same family as body

**Character:** A courier service code against a thermal printer's field grid. The condensed heavy grotesque shouts one thing per label; the mono records everything else on a single shared character grid.

### Hierarchy
- **Display** (900, clamp(2.5rem, 6vw, 4rem), line-height 0.88, -0.02em, wdth 72%, uppercase, word-spacing 0.08em, balanced): The headline at the top of the main label, with a one- or two-sentence summary under it in Prose at 1.125rem (max 52ch); later, section codes. Never the name. Wrap long compound names as one unit (no break inside "Al-Anbaki").
- **Name** (900, clamp(1.75rem, 4vw, 2.5rem), line-height 1, -0.01em, wdth 72%, uppercase): The page h1, in the profile block beside the photo. Smaller than the intro line by design.
- **Section heading** (900, clamp(2.25rem, 5vw, 3.5rem), line-height 0.9, -0.02em, wdth 72%, uppercase): The h2 that opens each section label (e.g. Experience). Bigger than the name, smaller than the intro line.
- **Row title** (Archivo 700, 1.125rem, snug): A role or item title in a tracking row, with its organisation below in Archivo 400.
- **Prose** (Archivo 400, 1rem, line-height 1.625, max 65ch): Summaries and highlight lists inside an opened row. Prose is never set in mono.
- **Body / Value** (400, 0.875rem, line-height 1.43, tabular numerals, wdth 100%): Every field value on a label: role, stack, dates, statuses.
- **Caption** (400, 0.875rem, line-height 1.43, wdth 112.5%, uppercase): The field name to the left of (or above, on mobile) its value. Same size and ink as the value.
- **Label** (600, 0.875rem, 0.025em tracking, wdth 100%, uppercase): Button text and the status sticker.

### Named Rules
**The Same-Size Caption Rule.** A caption is set at exactly its value's size and ink, widened to wdth 112.5% and uppercased. Never shrink it, grey it, or space it out with letter-spacing to make it a caption.

**The No-Eyebrow Rule.** Nothing sits above a display heading: no kicker, eyebrow, overline or numbered tag. The display line starts the label.

**The Shared Grid Rule.** All data fields share the one mono size. New hierarchy within a label comes from the display face or from width and weight, not from new mono sizes.

## Layout

Kraft fills the viewport (min-height 100dvh). Labels sit on it with a 16px side gutter on mobile and 40px from the md breakpoint (768px). A label's content is inset 20px on mobile and 40px from md, with the display block getting 24px top / 32px bottom on mobile and 40px top and bottom from md.

Inside a label, fields are a definition grid: one column on mobile (caption above value), and from sm (640px) a fixed 13rem caption column beside a fluid value column. Each field row takes 16px vertical padding, and rows are separated by a 1px ink rule; the display block is separated from the fields by a 1.5px rule. Actions live on a tear-off stub at the bottom of the label, right-aligned, wrapping, with a 12px gap.

Labels are whole units: a label is never cropped, faded or split across a layout boundary.

## Elevation & Depth

Depth is physical paper on cardboard. Labels and stickers cast short, warm shadows with a real offset down-right and a small blur, tinted kraft-ink for labels and ink for stickers. The label's shadow is a filter drop shadow on the whole label, so it traces the notch cutouts instead of boxing them. There is no tonal layering and no glow. Interaction depth is literal: a sticker peels up (more offset, more blur) under hover and presses flat (almost no shadow) when pressed.

### Shadow Vocabulary
- **Label lift** (`filter: drop-shadow(4px 6px 5px rgb(43 30 16 / 0.38))`): Every label resting on kraft, applied to the outer label element that wraps the body and its stub.
- **Sticker** (`box-shadow: 2px 3px 3px -1px rgb(20 20 20 / 0.35)`): Buttons and the status sticker at rest on a label.
- **Sticker lifted** (`box-shadow: 4px 6px 8px -2px rgb(20 20 20 / 0.35)`): Hovered button, paired with a 1px left / 2px up translate.
- **Sticker pressed** (`box-shadow: 0 1px 1px 0 rgb(20 20 20 / 0.3)`): Pressed button, paired with a 1px right / 1px down translate.

### Named Rules
**The Paper Shadow Rule.** Every shadow has both an offset and a blur. A zero-blur offset block is a different, brutalist world and does not belong here.

**The Shadow Follows the Cut Rule.** A label that carries cutouts takes its lift as a drop-shadow filter, not a box-shadow, so the shadow traces the die-cut edge and the ground stays visible through the notches.

## Shapes

Square-cut throughout: labels, buttons and stickers all have 0px corners, like die-cut label stock. The one curve is the tear-off stub's die-cut notches: 8px-radius half-circles masked out of the label body's bottom corners and the stub's top corners, meeting on the dashed perforation as two full holes through which the fluted kraft shows. The status sticker sits at a 1deg counter-clockwise tilt, as if slapped on by hand; labels themselves sit straight.

Borders are ink rules, not boxes: 1px between fields, 1.5px under the display block, 1.5px dashed for the perforation, and a 1.5px inset ring on the secondary button.

## Components

### Buttons
Stickers on the label: hard-edged, inked, and physically lifted.
- **Shape:** Square corners (0px), 12px by 20px padding, mono label type (600, uppercase, 0.025em tracking).
- **Primary:** Thermal Ink fill with Label Stock text. The single most important action on a label (Open resume).
- **Secondary:** Label Stock fill with Thermal Ink text and a 1.5px inset ink ring. Supporting links (GitHub).
- **Hover / Focus:** Hover peels the sticker up (translate -1px, -2px; lifted shadow) over 200ms on the peel curve (cubic-bezier(0.16, 1, 0.3, 1)). Press sticks it flat (translate 1px, 1px; pressed shadow) in 75ms. Focus-visible draws a 2px ink outline at 3px offset.
- **Reduced motion:** Transitions are removed; the hover and press states still apply instantly.
- **Disabled:** 50% opacity, no shadow, no pointer events.
- **Links:** With an href the button renders as a link; external links open in a new tab with noopener.

### Status Sticker
- **Style:** Priority Yellow fill, Thermal Ink text, label type (600, uppercase), 4px by 10px padding, sticker shadow, 1deg counter-clockwise tilt.
- **State:** Exists only for active or in-progress status. A finished or shipped item gets plain ink text in its value field, not a sticker.

### Labels (cards / containers)
- **Corner Style:** Square (0px).
- **Background:** Label Stock, Thermal Ink text.
- **Shadow Strategy:** Label lift as a drop-shadow filter on the outer label (see Elevation & Depth).
- **Border:** None on the label edge; internal rules only.
- **Internal Padding:** 20px mobile, 40px from md.

### Field Rows
A definition grid of caption and value in one mono size. Caption column 13rem from sm, stacked on mobile. 1px ink rule between rows, 16px vertical padding, tabular numerals.

### Tracking Rows (accordion)
A section label's entries read as a parcel's scan history: one row per entry, separated by 1px ink rules under a 1.5px rule beneath the section heading. Built once as `TrackingSection` (src/components/TrackingSection.tsx) on top of the reusable `AccordionItem` (src/components/Accordion.tsx), and used by Experience and Education. Each section maps its own data to entries (dates, title, subtitle, location, summary, optional highlights).
- **Collapsed:** From md, a 13rem mono date column (never wrapping), the title and organisation, a right-aligned 9rem mono location column, and a drawn 20px plus icon. On mobile the row stacks as date, then title and organisation, then location, with the icon top-right.
- **Open:** The plus rotates 45° into an × and the panel opens by animating grid rows from 0fr to 1fr over 300ms on the peel curve. The panel aligns to the title column and holds a summary paragraph, a highlights caption (Same-Size Caption; "Key highlights" by default, set per section, e.g. "Highlights" in Education) and a list with 6px square ink bullets. An entry with no highlights shows neither the caption nor the list.
- **Behavior:** Each row is a native button inside a heading, with aria-expanded and aria-controls, and its panel is a labelled region that is `inert` while closed. Rows open independently. Hover tints the row with 4% ink. The focus outline sits 4px inside the row. Reduced motion removes the transitions.
- **Current roles:** "Present" is plain ink text. Yellow stays reserved for statuses.

### Project Labels (featured projects)
The Projects section is a heading-only label followed by one large label per featured project (the first 3 with `featured: true` in src/data/projects.ts), with 24px / 40px gaps.
- **Layout:** from lg, two equal columns split by a 1px rule. The left column holds the screenshot, padded 20px / 32px, at 16:10 with object-fit cover and a 1px ink ring. The right column holds the content. Below lg the screenshot sits on top, above a 1px rule.
- **Title row:** the project number (display 900, wdth 72%, clamp(2.5rem, 5vw, 3.5rem), decorative and hidden from screen readers) beside the h3 title (display 900, wdth 72%, clamp(1.75rem, 3.2vw, 2.25rem), uppercase, balanced). The number never sits above the title (the No-Eyebrow Rule).
- **Body:** the description as prose (max 65ch), then field rows pinned to the bottom of the column: Type, Context (optional), Stack (items joined with " · ") and Status, with an 8.5rem caption column from sm.
- **Status:** "In progress" uses the Status Sticker. Completed projects show "Completed · Mon YYYY" in plain ink.
- **Links:** GitHub and Live demo appear only when the link exists, on a tear-off stub with notches. A lone link is primary. With both, GitHub is secondary and Live demo is primary. A project with no links has no stub.
- **Placeholder screenshots:** text-only "Screenshot / <name> / Awaiting pickup" images in public/projects/, kept framed only by the ring, so a real screenshot dropped in under the same filename needs no code change.

### Honours Rows
A section label with static (non-opening) rows on the tracking-row grid. From md: a 13rem mono date column (never wrapping), a 24px gap, then the name (Archivo 700, 1.125rem) over one line joining the organisation and the detail with " · ". On mobile: date, then name, then that line. Rows are separated by 1px rules. An organisation is left out rather than guessed, and the detail line carries the result instead.

### Contact (closing label)
The page's last label reads as a return address. "Let's talk" is set at the Section heading size, like every other section. Below a 1.5px rule, one field row on the shared 13rem + 24px grid holds an "Email" caption and the address as a `mailto:` link (Archivo 700, clamp(1.25rem, 3vw, 2rem), 2px underline at 0.18em offset that thickens to 3px on hover, wrapping anywhere on narrow screens). A tear-off stub holds secondary LinkedIn and GitHub buttons. Those links come from src/data/profile.ts, the same source as About. There is never a phone number.

### Cursor
A custom cursor (src/components/Cursor.tsx) replaces the system arrow on devices with a fine, hovering pointer. It is the one place the page uses glow and its own colour: Cursor Gold (`--color-cursor`, #dca543), chosen by the owner and used for nothing else.
- **Dot:** a 6px solid gold circle that sits exactly on the pointer.
- **Ring:** a 28px circle with a 1.5px border in gold at 55% opacity and a soft 10px gold glow at 35%. It trails the dot, closing 20% of the gap each frame.
- **Trail:** tiny gold particles drawn on one canvas. One drops every 12px of travel, up to 14 at a time. Each starts at a 1.6px radius and 35% opacity and fades out over 260ms. The canvas only redraws while the ring is catching up or particles are alive.
- **Over anything clickable** (links, buttons, accordion rows, `[role=button]`): the ring grows to 44px, its border drops to 30% and its glow softens. **Pressed:** the ring scales to 90%.
- **Off:** without `(hover: hover) and (pointer: fine)` or under `prefers-reduced-motion: reduce`, nothing renders and the system cursor shows. Both are re-checked live. It's hidden until the first move and when the pointer leaves the window.
- **Text fields:** while it's on, `html.custom-cursor` hides the system cursor everywhere except inputs, text areas, selects and contenteditable. Over those the whole effect hides and the normal text cursor returns. The rule is unlayered so it beats `cursor-pointer` utilities.
- **Accessibility:** decorative only: `aria-hidden` and `pointer-events: none`.

### Contact Form
The form (src/components/ContactForm.tsx) sits inside the Contact label under the Email row and sends straight to Formspree (`profile.formEndpoint`) with `Accept: application/json`. There is no backend.
- **Rows:** Name, Email and Message, each a field row on the shared 13rem + 24px grid with a 1px rule above. The mono caption is the field's `<label>`.
- **Boxes:** square, 1.5px ink border, Label Stock fill, 16px Archivo text (so iOS doesn't zoom), 12px padding, 50px tall single-line fields. Keyboard hints: Name capitalises words; Email turns off autocapitalise, autocorrect and spellcheck; both show a Next key. Message has 5 rows and resizes vertically. Boxes carry `scroll-mt-24` (`xl:scroll-mt-10`) so focus never lands under the top bar.
- **Validation:** custom on submit (`noValidate`). All three fields are required and the email is format-checked. An invalid box thickens its border to 2.5px and gets `aria-invalid` plus an `aria-describedby` message (Archivo 600, 0.875rem, plain ink) underneath. Focus jumps to the first problem. Each error clears as soon as its field is fixed.
- **Send row:** below a 1px rule, a status line (`role="status"`, `aria-live="polite"`, aligned to the field column) and a primary **Send message** button on the right (full width on phones, below 640px). While sending, the button reads "Sending…" and is disabled.
- **Success:** the form clears, and a Status Sticker reading **Sent** sits beside "Thanks, your message is on its way. I'll reply by email."
- **Failure:** the typed text stays. The line gives Formspree's error, or a connection message, plus the email address as a fallback `mailto:` link.
- **Spam:** a hidden `_gotcha` honeypot field.
- **Socials:** LinkedIn and GitHub stay on the label's tear-off stub, below the form.

### Navigation (routing slip and top bar)
The nav lists only built sections (src/data/sections.ts), numbered by position as 01, 02 and so on. The current section comes from `useActiveSection`: the last section whose top has passed 35% down the viewport, or, when the page is scrolled to the bottom, the section whose nav link was just clicked (else the last section). Scrolling by wheel, touch or scroll keys ends the clicked link's say. It is printed in reverse (Thermal Ink fill, Label Stock text) and carries `aria-current="location"`. Yellow is never used for navigation.
- **Routing slip (xl, 1280px and up):** a 15rem label in a second grid column beside the 64rem content column, sticky at 40px from the top. A "Route" caption sits over a 1.5px rule. Rows are 3rem display-face numbers (900, wdth 72%, 1.875rem) with mono names, separated by 1px rules. A tear-off stub holds a full-width primary Open resume button, so the resume stays one click away after About scrolls off.
- **Top bar (below xl):** a full-width label strip pinned to the top (z-20, label lift) with swipeable number-and-name items separated by 1px rules and a hidden scrollbar. The current item scrolls itself into view inside the strip. A small primary Resume button (`size="sm"`: 8px by 12px padding, same text size, at least 44px tall) sits behind a 1.5px rule at the right.
- **Scrolling:** links are plain `#id` anchors. `html` scrolls smoothly only under `prefers-reduced-motion: no-preference`. Sections carry `scroll-mt-20` (`xl:scroll-mt-10`) so headings land clear of the top bar.

### Tear-off Stub
The action strip at the bottom of a label, built as a separate paper piece: a 1.5px dashed ink perforation across its top edge, and die-cut notches made by masking 8px half-circles from the label body's bottom corners and the stub's top corners so the ground shows through. 20px padding, buttons right-aligned with a 12px gap.
- **Phones (below 640px):** the stub becomes a 2-column grid of full-width buttons. The primary action (Open resume on About) spans both columns and comes first, in the code as well, so keyboard users reach it first. Secondary links (LinkedIn, GitHub) sit side by side under it. From 640px the stub is one right-aligned row with the primary last.
- **Tap targets:** every button and link is at least 44px tall on phones. Inline links that sit in running layout, like the Contact email, get an invisible padded hit area (`py-2.5 -my-2.5`).

## Do's and Don'ts

### Do:
- **Do** put every content block on a white label (#f5f5f1) sitting on the kraft ground, with the label lift as a drop-shadow filter.
- **Do** set captions in the value's own size and ink, widened to wdth 112.5% and uppercased.
- **Do** reserve Priority Yellow (#f2e230) for the active or in-progress state; the selection highlight is the only other use.
- **Do** give every shadow an offset and a blur, and let buttons lift on hover and flatten on press.
- **Do** keep corners square; the stub's die-cut notches are the only round shapes, and they are cut out with masks so the ground shows through.
- **Do** drop transitions under prefers-reduced-motion while keeping the end states.

### Don't:
- **Don't** add a muted or grey text tier; label text is one ink (#141414).
- **Don't** put an eyebrow, kicker or overline above a display heading.
- **Don't** use zero-blur offset block shadows.
- **Don't** introduce new mono sizes for hierarchy inside a label.
- **Don't** use Priority Yellow as a decorative accent, hover colour or section fill.
- **Don't** add gradients beyond the kraft ground's corrugation flutes (the notch masks are cut geometry, not visible gradients).
- **Don't** fake a notch with a kraft-coloured disc; it breaks the flutes and the shadow.
