# Visitor spray wall

The portfolio footer keeps a visitor's paint in `localStorage` under
`jrb-spray-wall-v1`, as a downscaled transparent WebP (PNG fallback). It restores
on page load, stays visible after putting the can away, and scales with the
footer. No paint is uploaded, shared with other visitors, or sent to analytics.
Storage is specific to this browser/profile and site origin; clearing site data
removes it. If storage is blocked or full, painting still works for the current
page but may not survive a reload.

When saved paint exists, the can becomes available after that image finishes
decoding. A decode error releases the can too. This prevents a quick new stroke
or reload from overwriting a partially restored wall.

Clear wall removes the saved paint immediately, cancels drips and the current
stencil round, and wipes the visitor layer while a painter crosses the wall.
The original mural is a separate image and stays intact. Leaving, resizing,
putting the can away, or enabling Reduce Motion finishes cleanup immediately.
Undo cancels outstanding drips before restoring its single-stroke snapshot.

The painter is generated with Higgsfield GPT Image 2.6 using the site's
illustrated portrait and existing public gallery portrait at Jordan's request.
His red French chore coat, white double-knee painter's workwear pants, Cubs cap
and navy Converse come from the animated generation, including moving arms,
hands, knees and roller strokes. Job `00989fc8-602f-42ba-bc97-9e36a66a47d1`
quoted 1.5 credits. The provider returned sixteen 80ms frames despite a requested
36; the checked-in animation uses the actual decoded frames.

Run `node scripts/prepare-painter-motion.mjs` to rebuild the atlas and metadata
from `src/assets/spray/source/jordan-painter-workwear.gif`. The browser plays
two cycles at 100ms/frame (3.2 seconds), with the wipe aligned to the roller.
Frames start at zero on every Clear and all animations stop on cancellation.
The atlas loads after opening the spray tools, only when motion is allowed;
Clear waits for decoding and clears safely if loading fails. Escape can finish
while decoding is pending without letting that old load affect a later Clear.
Visitor artwork never goes to the generator or server.

## Interaction contract

- Build spray-toolbar actions and nozzle selectors with
  [SprayToolButton](../src/components/footer-art/SprayToolButton.astro). Each
  control supplies an accessible name and SVG artwork. The component owns the
  hit target, sticker treatment, hover, keyboard focus, press and reduced motion.
- Use the paint canvas as the coordinate origin for the pointer, aim dot and
  brush. Keep the can sprite's pivot on its calibrated tip when it tilts or
  changes color. When replacing a can image, measure its tip on the new artwork.
- Verify Clear alongside its neighbors on desktop and compact screens. Check a
  needle-cap dab under the aim dot on pointer-down and confirm touch uses the
  contact point.

Clear's roller paths come from Higgsfield GPT Image 2.6 SVG job
`df578c94-1697-4fbc-931c-7260eb3bfe37` (0.75 credits quoted). The returned SVG
contained two static paths on a 24-unit grid. The toolbar animates those paths
with its shared stencil-draw CSS.

Focused regression: `pnpm exec playwright test tests/e2e/spray-wall.spec.ts`.
Existing footer/control regression: `tests/e2e/eggs.spec.ts`. Check desktop and
compact screens with real pointer input, reload before arming, Clear wall,
Escape during cleanup, keyboard focus, and Reduce Motion.
