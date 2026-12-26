## Header logo and mobile text
- [x] Match the header logo to UX title-bar navy without changing its artwork.
- [x] Update mobile subhead and body left inset to 24px.
- [x] Verify the logo and text spacing.

## Grainger image updates
- [x] Replace step 3 with the uploaded image and remove surrounding white background.
- [x] Remove the bottom-left photo fragment from step 2.
- [x] Verify both images and their enlarged views.

## Press Ganey step 3 image
- [x] Replace step 3 with the uploaded specification pages and remove the exterior background.
- [x] Verify the replacement and enlarged view.

## Contact email
- [x] Update the contact email link to me@lenperez.com and verify its destination.

## Purchasing step move
- [x] Move project 4's first step before project 1's first step, preserving its image and description.
- [x] Verify both projects and their new step order.

## Paint Selection Tool move
- [x] Move project 4's remaining step before project 1's current step 12.
- [x] Hide the now-empty project 4 while preserving retained project numbers, and verify the step order.

## Final project numbering
- [x] Number Press Ganey 03, hide UI Grainger, and number Medtronic 04.
- [x] Verify the visible projects, navigation, and banners.

## About section
- [x] Add the uploaded image's About content after Medtronic and before Contact.
- [x] Verify the section and its header link on desktop and phone.

## Grainger step 6
- [x] Keep all three complete pages in one image without overlap, restoring the obscured employee sidebar.
- [x] Verify the combined thumbnail and enlarged image on desktop and phone.
## Fixed-height image slots
- [x] Give every project picture slot a fixed 240px height so the page stops shifting while pictures load.
- [x] Verify zero layout shift on desktop and phone, and that pictures and the enlarged view still work.

## Header menus open on hover
- [x] Case Studies and UX/UI Design open when the pointer moves over them, and close when it leaves.
- [x] Keep click, keyboard focus and Escape working; verified on desktop, tablet and phone.

## Accessibility and keyboard review
- [x] Fix enlarged-image isolation, navigation focus, contrast, and contact announcements.
- [x] Verify keyboard-only flows, both themes, reduced motion, and phone layout.

## Unused portfolio asset cleanup
- [x] Replace the blanket screenshot import with explicit references, preserving hidden project content.
- [x] Verify all visible images and enlarged views still load.

## Visible-content scroll optimization
- [x] Limit project motion calculations to content within 100px of the screen while preserving hero fades.
- [x] Test observer entry, exit, cleanup, and reduced motion; verify scrolling on desktop and phone.

## Batched scroll measurements
- [x] Separate scroll measurements from style updates and reuse shared title-bar measurements.
- [x] Test measurement ordering and hero fade timing; verify scrolling on desktop and phone.

## Scoped scroll rendering hints
- [x] Add compositor hints only to active moving/fading content and release them offscreen and on cleanup.
- [x] Verify scrolling, sticky titles, enlarged images, and reduced motion on desktop and phone.

## Local font loading
- [x] Self-host and preload one Archivo variable font covering weights 200–700, with its license.
- [x] Remove Google Fonts requests and verify every weight and layout on desktop, tablet, and phone.

## On-demand enlarged-image viewer
- [x] Load the enlarged-image viewer only after a visitor chooses an image.
- [x] Verify deferred loading, keyboard focus restoration, Escape, and image display on desktop and phone.

## Code hygiene and export readiness
- [x] Audit the full prototype and approve the refactoring plan.
- [x] Capture baseline appearance and interactions across themes and screen sizes.
- [x] Modularize portfolio views, typed content and navigation hooks without visual changes.
- [x] Preserve asset bytes and make hosted media portable for external development.
- [x] Consolidate tokens, contact types and remove unused code, packages and assets.
- [x] Document local setup, preview, architecture and remaining integration TODOs.
- [x] Verify visual equivalence, interactions, tests, lint, types and clean export build.
