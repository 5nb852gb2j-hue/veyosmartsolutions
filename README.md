# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## IndexNow (Bing en andere deelnemende zoekmachines)

Bij een push naar `main` vergelijkt de GitHub Actions-workflow de sitemaps,
HTML en lokaal gelinkte statische bestanden met de vorige versie. De workflow
wacht op het overeenkomstige commitnummer op het hoofddomein en meldt dan
nieuwe, gewijzigde en verwijderde URL's aan IndexNow. De verificatiesleutel in
`public/` is openbaar en hoort bij het protocol; er is geen geheim nodig.

- Lokaal controleren: `npm run build && npm run indexnow -- --dry-run` (geen verzoek).
- Bij een mislukte workflow: controleer Cloudflare Pages en voer op GitHub
  onder **Actions → IndexNow na publicatie → Run workflow** de workflow op
  `main` opnieuw uit; die meldt alle sitemap-URL's.
- Een succesvolle melding garandeert geen indexering. Gebruik voor Google
  de bestaande sitemap en Google Search Console.
- Laat Cloudflare Pages op `main` bouwen; het openbare
  `/seo-deployment.txt` moet de actieve commit bevatten. Cache die tekst niet.
