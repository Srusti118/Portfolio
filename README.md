# srusti.dev

Portfolio for Srusti Patel. Astro + Tailwind CSS v4 + TypeScript (strict). Ships as static HTML with almost no JavaScript.

## Run

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # type-check + build to dist/
```

## Edit content

Every word on the site lives in `src/data/site.ts`: projects, journey, stack, stats, links.
Project visuals are hand-built HTML mockups in `src/components/Mockup.astro`.

## Deploy

Vercel picks up Astro automatically: framework "Astro", build `pnpm build`, output `dist`.
