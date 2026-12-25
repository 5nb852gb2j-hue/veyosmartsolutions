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

## Klantenreviews en lokale vindbaarheid

`src/data/reviews.ts` bevat vier echte Google-reviewcitaten en de score met
peildatum 25 december 2026. Pas score, aantal en peildatum aan wanneer je
de beoordelingen opnieuw controleert. Gebruik geen verzonnen beoordelingen.
De links naar het bedrijfsprofiel en reviewformulier staan in
`src/data/business.ts`. De pagina `/werkgebied/` licht de bestaande regio's
en echte realisaties toe. Er is geen zelftoegekende review-schema-markup.

## Offertes en Google Analytics

De bestaande Formspree-endpoint blijft behouden. Dienstspecifieke offerteknoppen
vullen op de homepage een categorie vooraf in. Na bevestiging door Formspree
stuurt het formulier de bezoeker door naar `/bedankt/`; bij een fout blijven
de ingevulde velden behouden en kan de bezoeker opnieuw proberen.

Google Analytics (bestaande property) laadt alleen na toestemming en alleen op
het hoofddomein. De footer biedt toegang tot cookie-instellingen. De metingen:

- `quote_click`: klik naar het offerteformulier, met `service_type`.
- `contact_click`: klik naar telefoon, mail of WhatsApp, met `contact_method`.
- `generate_lead`: bevestigde formulierinzending, met `service_type`.
  Een rechtstreeks bezoek aan de bedanktpagina telt niet als aanvraag.

Er worden geen namen, telefoonnummers, e-mailadressen of berichten uit het
formulier aan Google Analytics meegegeven. De bestaande privacytekst en het
cookiebeleid beschrijven de nieuwe metingen. Controleer ook de instellingen
van de betrokken diensten.

Test na publicatie een echte, herkenbare testaanvraag (met eigen gegevens),
controleer de ontvangst in Formspree/e-mail en de bedanktpagina. Accepteer
voor die test de statistiekcookies. Controleer vervolgens in GA4 het event
`generate_lead` en markeer het als belangrijke gebeurtenis. Controleer ook
weigeren en het opnieuw openen van de cookie-instellingen; controleer dat
GA4 lokaal niet laadt. Automatisch opnieuw verzenden is bewust niet voorzien.
