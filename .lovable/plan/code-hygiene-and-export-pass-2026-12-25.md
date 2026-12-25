# Code hygiene and export pass

Goal: the site looks, reads and behaves exactly as it does now, but is organised for VS Code / Antigravity and runs outside Lovable. No new packages. Nothing below starts until you approve.

## Audit: what I found

I also installed, built and ran a throwaway copy the way you would after cloning it.

**Already healthy**
- Clean `npm install` and `npm run build` succeed, there are no type errors, and all 22 tests pass.
- No `any`, `console.log`, Figma or versioned imports, missing `key` props or stale hook dependencies in the site's own code.

**Will break or mislead you outside Lovable**
1. **11 files are missing from the code.** The logo, résumé PDF, seven About photos, the Analytics image and the Grainger high-fidelity image are only pointers to Lovable hosting. The four I requested from the local copy all returned "not found".
2. **`npm run preview` fails on every page.** It looks for the build in a different folder from where the build puts it. A standard Node build of the same code did run correctly.
3. **The contact form cannot save messages locally.** It needs a private key that Lovable Cloud does not hand out. The rest of the site works without it.

**Needs tidying**
- `src/routes/index.tsx` is 450 lines holding all project copy, navigation, every section and the image viewer state.
- 45 of the 46 starter controls in `src/components/ui/` are unused (only Button is used), along with 35 packages that exist only for them or for nothing.
- 18 superseded screenshots (about 9.8 MB), two old logo/icon files and two unused image pointers.
- 441 lint errors, all formatting, plus 8 minor warnings.
- Repeated label styling, unnamed scroll-effect numbers, one unused CSS class, unused chart and sidebar colours, and scroll code no element uses.

**Not in this project:** there is no chatbot, voice or video, and no unwired buttons. I will not invent stand-ins for them. The two CDK Global menu entries are intentionally disabled and stay that way.

## What I will do

### 1. Record the current look
Capture the page in light and dark at phone, tablet, your current window size and desktop, including open menus and the enlarged image, to compare against at the end.

### 2. Bring hosted files into the project
Download the 11 files unchanged (about 4.8 MB) and point the site at the local copies. The résumé keeps its filename.

### 3. Move content into `src/data/`
Projects, menu entries, hero and About copy, contact details and page title/description move word for word into typed files. The hidden Grainger UI project is kept; an empty leftover project entry is removed.

### 4. Split the page into components
Each piece gets a typed props interface. The main page becomes a short file that assembles them.

### 5. Consolidate styling
- Name the repeated values once in `src/styles.css`: small-label text, header offsets, content width and hero animation timing.
- Move repeated link and menu styles into shared definitions.
- Remove the unused class and colours. All visible values stay identical.
- The server error page keeps its own colours because it must display when the main stylesheet is unavailable.

### 6. Type the contact flow
Put the form's fields, validation and success/error result in one shared schema. Add a `// TODO:` where an email notification would connect: messages are currently saved to the database only, and nothing emails you.

### 7. Remove dead weight
Delete the unused starter controls, their packages, superseded images and dead code, then fix formatting and lint warnings. Deleted files stay recoverable from project history, and starter controls can be re-added individually.

### 8. Make it ready to export
- Add a local preview command that works.
- Rewrite the README with setup, structure, where to edit content and colours, and known limits.
- Add `.env.example` listing setting names only.
- Give the package a proper name and exclude generated files from linting.

### 9. Verify and hand off
- Compare against step 1 and resolve any visual difference.
- Check menus, keyboard use, theme, scrolling, enlarged images, résumé and form validation. I will not send a real contact message.
- Repeat the clean install, type check, lint, tests, build and local preview in a fresh copy.
- Send you the summary you asked for: structure, data and token locations, and remaining TODOs.

## Technical details

```text
src/
  routes/index.tsx          page metadata + section composition only
  components/
    layout/                 SiteHeader, DesktopNav, NavDropdown, MobileNav,
                            SiteLogo, ResumeLink, ThemeToggle
    sections/               HeroSection, AboutSection, ContactSection
    projects/               ProjectSection, ProjectStep
    contact/                ContactForm
    overlays/               EnlargedImage (still loaded on demand)
    ui/                     Button
  data/                     projects.ts, navigation.ts, about.ts, site.ts
  types/                    portfolio.ts
  hooks/                    use-parallax, use-header-height,
                            use-nav-dropdown, use-section-navigation
  lib/                      contact.schema.ts, contact.functions.ts, theme.ts
  assets/                   work/, about/, logo
  styles.css                all theme tokens
```

- Kept as is: project order, numbers and banners; sticky title bars; batched scroll measurement; pre-paint theme script; Radix Dialog; and explicit screenshot imports.
- `allProjects` moves out of the route file, and `resolveTheme` out of `ThemeToggle`. This clears two warnings and improves live refresh. Tests change import paths only, not expectations.
- Header-height fallbacks currently differ (72px and 76px). They get names but keep their values, so first paint does not shift.
- Files generated by Lovable Cloud or the router are left alone and excluded from linting. No database, permission or contact-delivery behaviour changes.
- `@lovable.dev/vite-tanstack-config` stays. It is a public package and worked in the clean install.
- `.env` is tracked in Git. By name, it holds only the project address, ID and publishable key, which are designed to be public. No private key is listed.

## Left for you after the move
- Decide how the contact form should save or send messages if you host the site outside Lovable.
- Choose one package manager. The project has a Bun lockfile, and `npm install` creates a second one.
- Keep the repository private if the client screenshots, résumé or phone number should not be public in source form.

## Optional ideas, not included
- Email contact messages to me@lenperez.com.
- Convert the large PNG screenshots to a smaller format.
