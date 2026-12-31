# Alireza Chizari Developer Hub

A bilingual Next.js portfolio with an interactive terminal, project catalog, Chizari UI gallery, MDX blog, and Sandpack playground.

## Run locally

Requires Node.js 24 and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000/en or http://localhost:3000/fa.

## Checks

```sh
pnpm lint
pnpm build
pnpm typecheck
```

## Site configuration

Copy `.env.example` to `.env.local`. Set `SITE_URL` to the production origin for metadata and the sitemap. Set the optional contact and résumé values only when the corresponding links are ready to publish.

Project entries and profile translations are in `src/features/portfolio/content.ts`. Component examples are registered in `src/features/components/registry.ts`. Articles are written in MDX for each locale.

The playground runs visitor code in Sandpack’s embedded browser environment. The editor saves drafts locally, shares small snippets in URL fragments, and exports projects as JSON. Visitors should only open snippets they intend to run.

## Deployment

Deploy as a Next.js project on Vercel and set the environment variables for the target environment. The GitHub Actions workflow verifies lint, types and the production build. Feature branches are retained after merge.
