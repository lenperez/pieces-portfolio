# Pieces Portfolio

Len Perez's UX and UI portfolio: a single page with project case studies, an About section and a contact form.

- **Live site:** https://pieces-portfolio.lovable.app
- **Edit in Lovable:** https://lovable.dev/projects/15ce1e16-c76b-487b-9eb0-7aa57697fbda

Built with React 19, TypeScript, TanStack Start, Vite and Tailwind CSS v4. Changes pushed to `main` sync back to Lovable.

## Run it locally

You need Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

| Command             | What it does                                                        |
| ------------------- | ------------------------------------------------------------------- |
| `npm run dev`       | Starts the development server and prints its address                |
| `npm run preview`   | Makes a production build for Node and serves it at `localhost:4173` |
| `npm run build`     | Makes the production build for the Lovable host                     |
| `npm run typecheck` | Checks types                                                        |
| `npm run lint`      | Checks code quality and formatting                                  |
| `npm run format`    | Fixes formatting                                                    |
| `npm test`          | Runs the tests                                                      |

The repository has a Bun lockfile (`bun.lock`). `npm install` creates a second one, `package-lock.json`: use one package manager and commit only its lockfile.

## Where things live

```text
src/
  routes/index.tsx        The page: metadata and section order
  routes/__root.tsx       Document shell, theme script, error pages
  data/                   All content (see below)
  types/portfolio.ts      Types for projects, steps and navigation
  components/
    layout/               Header, menus, logo, résumé link, theme toggle
    sections/             Hero, About, Contact
    projects/             A project and its steps
    contact/              Contact form
    overlays/             Enlarged image view, loaded when first opened
    ui/                   Shared button
  hooks/                  Scroll effects, header height, menus, section navigation
  lib/                    Contact validation and saving, theme choice, helpers
  integrations/           Written by Lovable Cloud: do not edit
  assets/                 Logo, project images, About photos
  styles.css              All design tokens
  test/                   Tests
public/                   Résumé PDF, favicon, font
```

## Common edits

| To change                             | Edit                                                |
| ------------------------------------- | --------------------------------------------------- |
| Project copy, images, order, numbers  | `src/data/projects.ts`                              |
| Menu labels and "coming soon" items   | `src/data/navigation.ts`                            |
| Hero copy, contact details, metadata  | `src/data/site.ts`                                  |
| About copy and photos                 | `src/data/about.ts`                                 |
| Contact form labels and messages      | `src/lib/contact.schema.ts`                         |
| Colors                                | `:root` (light) and `.dark` in `src/styles.css`     |
| Label style, page width, intro timing | `:root` in `src/styles.css`                         |
| Scroll effect distances and speeds    | Constants at the top of `src/hooks/use-parallax.ts` |
| Résumé                                | Replace `public/LenPerez_UXresume.pdf`              |

## Contact form

Messages are saved to the `contact_submissions` table in Lovable Cloud. Saving needs a private key (`SUPABASE_SERVICE_ROLE_KEY`) that Lovable Cloud supplies on the published site and does not reveal. In a local copy the form validates, then shows its "Something went wrong" message; the rest of the site works.

Open items, marked `TODO` in `src/lib/contact.functions.ts`:

- Nothing emails the site owner when a message arrives.
- Hosting outside Lovable needs its own place to save or send messages.

See `.env.example` for the setting names. The committed `.env` holds only public values: never add a private key to it.
