# Maison de Marc — Editorial Folio 2.1

Local implementation based on the supplied `MdM_Editorial_Folio_2_1(1).html`.
Not published. No production data, media, hosting, DNS or access settings changed.
The removed watch-brand section stays removed.

## Implementation

- `public/boutique.mjs`: shared product-card renderer uses the existing gallery, editorial badges, product data and detail routes. Story panels replace the flip interaction; the catalog reset interface is retained.
- `public/folio-layout.mjs`: container-based grid/rail dimensions, synchronized information-rail heights and existing-content eligibility. No external library.
- `public/editorial-folio.css`: dark folio surfaces, full-width 3:4 photographic viewport, independent story column and responsive stacked story.
- `public/heritage-tokens.css`, `public/midnight-theme.css`: Midnight Ink boutique/arrivals, dark accessible discovery controls and light journal transition.

The visual reference's fixed photographic geometry is retained. Its demo products, invented stories, favorite control, ratio selector, interaction-mode controls, gradients and strong shadows are not imported. Existing original photos and configured crop positions are unchanged. Detail galleries keep their own 4:3 layout and click-to-zoom.

## Interaction choices

Click opens and pins the story. Delayed hover is intentionally omitted: it is optional in the brief and would move neighboring cards while browsing. Only one folio per collection is open. Close and Escape return focus; closed story content is inert. Product images and product-detail links remain independently usable.

Desktop uses a two-cell expansion with the photo retaining its closed width. The homepage keeps its native horizontal rail and brings the expanded folio into view. Smaller containers stack the story beneath the photo. Long desktop stories scroll inside the independent story column; mobile stories expand to their complete height. No excerpt is silently truncated. Every watch now has a story action. Missing story content is explicitly marked with a neutral empty-state message and a product-details link; existing stories and verified article links are preserved.

## Validation

- 83 Node tests pass, including container-boundary geometry, story eligibility and existing gallery/zoom regressions.
- TypeScript check passes.
- Local production build passes.
- 100 isolated CMS integration checks pass (test D1/R2 only, no live data).
- Changed gallery/layout JavaScript passes targeted lint.
- Existing lint baseline: two errors in `app/admin/ui.tsx` and 13 warnings. No new lint errors introduced by the folio work.
- The owner fixture at `/admin/boutique-check` now checks folio opening/closing, one-open behavior, long stories, responsive widths, equal closed heights, image persistence, filtering and existing product/lightbox behavior.
- Browser fixture is NOT executed: managed preview relay is unavailable. Actual Desktop/iPad/iPhone, touch and reduced-motion visual checks are pending. No screenshots are claimed.

## Local review

Use the existing README installation/start commands. The public hosted URL remains at its previous version. No deployment should be performed without the owner's explicit instruction.
