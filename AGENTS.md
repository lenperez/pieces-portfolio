<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep project title bars CSS-sticky within their project sections, using the observed header height as their offset so navigation resizing never causes overlap.
- Use dedicated semantic UI title color tokens for UI project bars so their appearance can change independently of UX titles and other primary-colored surfaces.
- Render the monochrome header logo as an asset mask with the primary color token so it stays synchronized with UX title bars.
- Theme: .dark class on <html> set pre-paint by an inline script in __root.tsx (localStorage 'theme' overrides prefers-color-scheme); ThemeToggle keeps it in sync — avoids a flash of the wrong theme.
- Portfolio display order is separate from navigation categories; preserve retained project numbers after removals and allow explicit banner overrides so requested identities are not renumbered.
- About is an in-page section between the portfolio and Contact; render reference-image content as accessible text so it adapts to small screens and themes.
- Steps may contain individually titled images; each image opens independently in the existing enlarged view to preserve inspection and keyboard access.

- Enlarged images use Radix Dialog for focus containment, background isolation, Escape and focus restoration; never hand-roll modal focus management.
- Navigation uses disclosure buttons with controlled link panels and moves focus to destination headings after same-page navigation.
- Separate blue text tokens from filled blue surface tokens so each meets contrast requirements in both themes.

- Import portfolio screenshots explicitly rather than with a wildcard glob so superseded images stay out of deployment output; retain explicit references for intentionally hidden project content.
- Gate project scroll effects with IntersectionObserver using a 100px viewport margin; keep hero layers active so fast scroll jumps still clear them, and disconnect the observer on cleanup.
- Measure all active scroll layers before writing styles, cache shared rectangles per frame, and remove the previous hero translation from measurements to preserve fade timing without forced read-after-write layout.
- Scope compositor hints to active scroll effects (opacity for steps, transform and opacity for heroes); release them on observer exit, offscreen hero jumps, and cleanup to avoid persistent GPU memory use.

- Structure: content lives in typed files under src/data, views in src/components/{layout,sections,projects,contact,overlays}, shared controls in components/ui, behavior in src/hooks; src/routes/index.tsx only assembles them — so copy and layout can change independently.
- Keep site media as real files in the repository (src/assets, public), not Lovable-hosted .asset.json pointers — the site must run from a plain clone outside Lovable.
- Shared layout, label and intro-timing values are named once in :root in src/styles.css; scroll-effect values are constants in use-parallax.ts — so visual tuning happens in one place.
- `npm run preview` builds for Node through scripts/preview.mjs because the default build targets the Lovable host, which `vite preview` cannot serve.
