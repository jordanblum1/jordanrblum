---
version: alpha
name: Jordan Blum Editorial
description: Warm paper, dark ink and clear editorial reading surfaces.
colors:
  primary: "#9C4037"
  secondary: "#746960"
  neutral: "#F7F3ED"
  surface: "#FCFAF6"
  text: "#2B2521"
  border: "#DDD5CB"
  success: "#52735B"
  warning: "#A86E32"
  error: "#A3453C"
typography:
  h1:
    fontFamily: Chillax
    fontSize: 4rem
    fontWeight: 600
    lineHeight: 1.06
  body-md:
    fontFamily: Switzer
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.65
rounded:
  sm: 8px
  md: 16px
  lg: 32px
spacing:
  sm: 8px
  md: 16px
  lg: 24px
components:
  body:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.text}"
  secondary-text:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.secondary}"
  text-link:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
---

## Overview

This is a machine-readable companion to the existing [brand book](docs/brand.md) and [generated tokens](src/styles/tokens.css). The vault brand book remains canonical; this file documents the current implementation and does not replace or regenerate it.

The portfolio is a quiet editorial shell with expressive product evidence. The app-documentation surface is **Decide/Learn**: find the right app, understand its rules, restore a purchase, contact its maker, and read the app's own privacy policy. Reference strategy: **existing product system**. Preserve the site's paper/ink palette, readable Switzer prose, Chillax destination headings, generous spacing and plain text links. The Stamp Shift overview is now an explicitly approved standalone game microsite; its scoped contract is [Stamp Shift landing](docs/stamp-shift-landing-DESIGN.md). Other app documentation retains this existing system.

## Colors

Map primary to `--accent`, secondary to `--ink-muted`, neutral to `--paper`, surface to `--paper-raised`, text to `--ink`, and border to `--hairline`. Use ink on paper for normal text and oxblood for links/focus. Decorative hairlines never carry meaning alone. Keep light-only browser/native-control styling. Do not modify generated tokens without following the brand-book workflow.

## Typography

Switzer handles prose and interface text; Chillax 600 handles major destination headings. Font files are the existing local assets. The rest of the portfolio retains its established Fraunces, Geist Mono and expressive font roles from the brand book. App docs need no additional fonts. Limit reading columns to `--measure` (42rem); `--wide` is 72rem. On app-docs pages, h1 scales from 2.5rem to 4rem; h2 is 1.5rem, body is 1rem/1.65 and lead text is 1.125rem.

## Layout

Use the existing 4px spacing scale. A simple header links home, app docs and email. App pages have a narrow overview/support/privacy navigation beside one reading column, collapsing above the text on mobile. The directory uses editorial rows rather than cards. Footer links stay visible without scripting. Links and disclosures retain 44px targets, conventional reading order and a skip link to a focusable main landmark.

## Elevation & Depth

App documentation is flat: paper, typography and quiet dividers. The portfolio's existing texture and elevation rules remain unchanged. No gradient, glass, decorative shadows or added artwork is needed for reading/support pages.

## Shapes

Retain the brand's 8/16/24/32px radius vocabulary where needed; reading pages do not require rounded containers. Do not introduce Stamp Shift's character art or bright puzzle palette as shared-site chrome.

## Components

### Portfolio footer actions

The direct links and buttons in `.footer-cta-group` share one surface, typography, pill geometry and hover/focus/press rule in `Footer.astro`. Work uses opaque paper and ink over the mural; Chat retains the accent variant. Keep both readable at 4.5:1, at least 44px tall, and within the viewport. Reduce Motion preserves the surfaces and focus outline while removing travel. Navigation links elsewhere keep their existing treatment. See the [footer verification map](README.md#portfolio-footer-verification).

The footer's playful tools use the artifact itself as the control. The film frame toggles grain, its adjacent print strip develops the page, and the spray can can be dragged from the wall. Each gesture keeps a normal click and keyboard activation on a labeled 44px target. Jordy's sticker follows the same drag-or-activate rule inside chat. Gesture cancellation returns the artifact to rest without triggering it.

### App documentation

Text links use the existing oxblood underline and a visible focus outline. Current documentation sections pair text with `aria-current`. FAQs use native `details`/`summary`; contact links use native `mailto:`. Only the Stamp Shift overview may load its isolated game-landing motion scripts; its scoped contract supersedes this editorial shell for that overview. Support, privacy and the directory remain static. Use a visible email label, an explicit per-app notification request on form submission, 44px controls, pending/disabled/error/success states and a live status region. No new dependencies. Global tokens, font faces and primitives come from `global.css`; page styles are scoped beneath `.app-docs`.

## Do's and Don'ts

Keep rules, privacy language and purchase information specific and verifiable. Do not invent store URLs, prices, popularity claims or policies for apps not yet documented. Do not animate reading text or couple documentation to the personal site's chat widget, transcript storage, reveal scripts or easter eggs. Preserve the portfolio's other surfaces.

## App documentation contract

`src/layouts/AppDocs.astro` deliberately does not import `Base`, `Nav`, `Footer` or `ChatWidget`, because those components load scripts and assistant behavior. It reuses global CSS and local fonts through a static shell. Tests assert zero script elements on support, privacy and directory, no chat controls, stable canonical URLs, working keyboard disclosures/navigation, and narrow-screen layout.

The local documentation registry is `src/data/apps.ts`; app contact is centralized in `src/data/studio.ts` and uses the studio aliases after independent delivery checks. The complete directory uses the pure-text `src/data/ios-apps.ts` catalogue and links to existing studio/external destinations where no personal-host pages exist. To add local documentation, add one registry entry and create its overview, support and bespoke privacy pages under `src/pages/apps/{slug}/`, using the shared layout. Only list apps after those routes exist. Never inherit another app's data practices by generating a generic policy from its registry entry. Keep the `/apps/{slug}/support` and `/apps/{slug}/privacy` addresses stable for app-store review and existing users. The Stamp Shift overview is a Decide/Learn live-product surface: its primary download link reaches the verified App Store listing. Shared waitlist behavior is preserved in a test-only fixture; it does not collect new launch signups on the live overview. Reference provenance: the installed popular-web-designs Figma template informed only restrained chrome with colorful product evidence; retain existing fonts, layout and tokens, never clone its composition.

Publishing remains an owner action; these files alone do not deploy the site.

## Stamp Shift overview exception

Jordan explicitly requested a compact, independently branded game page on October27,2026. Use [its scoped DESIGN.md](docs/stamp-shift-landing-DESIGN.md) for `/apps/stamp-shift` only; retain all support/privacy URLs and their static reading surfaces. No personal-site navigation or repeated owner-name attribution belongs on the game overview.

## Independent studio build

Blum Studios uses `astro.studio.config.mjs`, `studio/` and its scoped [design contract](studio/DESIGN.md) on buildwithblum.com. The default personal build, homepage, canonical host and chat remain unchanged. Studio app routes reuse the existing Stamp Shift sources; metadata and hosting disclosures follow the selected site. Public app support/privacy URLs on the personal host remain available during domain cutover.

## iOS apps portfolio collection

The personal homepage stays an Explore surface with four independent-project features. Its iOS apps feature groups Stamp Shift, Alive Still and Birthday as three genuine, fully contained licensed iPhone composites, with a short shared caption and one link to Build with Blum's Work collection. Reuse src/data/ios-apps.ts for both sites. Preserve existing project hover/focus treatment and reduced motion; no additional homepage sections or separate app-card grid.

The jeX feature uses a fully contained composite of actual public-demo captures: a desktop natural-language search beside mobile Likes browsing. Keep the demo marker, source filters and real results intact; its link opens the public demo. The fourth feature uses a centered ten-column field and collapses to one column on phones, where a complete portrait search capture replaces the desktop pair for legibility. Capture provenance is in [jeX media](docs/jex-media.md).
