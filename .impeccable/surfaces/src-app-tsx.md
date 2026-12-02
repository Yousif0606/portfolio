---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface: portfolio home (single page)

Mode: Experience. Audience: tech recruiters skimming; action: open the resume or get in touch. Proof: real experience and projects from `src/data/*` only. Build path: code-led (no image generation).

Current scope (issue #4): theme tokens, two fonts, one reusable button, and a token-only demo on the home page. Later issues build the sections inside this world.

## Direction contract

THESIS: A builder who ships, so every project is a labelled parcel with a real status, declared contents and a scanned history. It refuses the default developer portfolio: a dark hero with a gradient name over a row of equal cards.

OWN-WORLD: Corrugated kraft is the page ground. White thermal-print labels sit on it as the content surfaces, with black thermal ink, hairline label rules and field captions in a wide mono. One fluorescent priority-yellow sticker marks only the active or in-progress state. Display type is a heavy condensed grotesque, the way courier service codes are printed. Field captions are set in the same black ink, widened, on the same mono size as their values. Labels lift off the kraft with a tight paper shadow. They don't use brutalist block shadows.

STORY: The visitor sees one shipped builder at once, reads each project's status and stack like a waybill, trusts it because every field is real, and tears off the Resume.

FIRST VIEWPORT: Kraft fills the viewport. One large white label takes about two-thirds of the width on desktop and the full width on mobile, with a 16px gutter. On it: an intro line in huge condensed caps, a rule, then a profile block with a square ID photo, the name at a smaller display size (the page h1), and Service and Status fields (the status on the priority sticker). The Resume action is the primary button on a perforated tear-off stub at the bottom-right. No caption sits above the intro line (the eyebrow ban). The name never takes the huge type. Nav runs as routing codes along the top edge.

FORM: grounded candidate 3 of 7 (courier waybill). seed:d7fba8e80c91bc9e
Raises: whole label units, never fractional (from azulejo). Missing data prints as an "Awaiting pickup" label (from vhs). One identical label format repeats as each section's ruler (from vu). All data fields share one mono character grid (from ascii).
Translation: issue #4's "solid offset shadow" button is expressed as a label lifting off kraft (offset plus a small blur). Hover peels it up and press sticks it flat.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved
- Barcodes appear only if they encode something real (e.g. a project URL); otherwise leave them out.
- Issue #4's wording (off-white, orange-red, offset shadow) needs updating to this world.
