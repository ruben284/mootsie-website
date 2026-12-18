# Mootsie — website (mootsie.nl)

Statische site zonder framework. Eén bouwscript vult de pagina met de teksten uit het CMS.

## Waar staat wat
- `content/home.json` — alle teksten van de homepage. Dit bestand beheer je via Pages CMS.
- `src/index.html` — de opmaak van de homepage, met `{{veld}}` op de plek van elke tekst.
- `public/` — bestanden die ongewijzigd op de site komen: de privacyverklaring (pagina en pdf),
  de promovideo, de QR-code en het plaatje voor het delen van de link.
- `scripts/bouwen.mjs` — bouwt de site naar `dist/` (`node scripts/bouwen.mjs`, Node 18+).
- `.pages.yml` — de formulieren van Pages CMS.

## Beheer (Pages CMS)
Teksten beheer je via [Pages CMS](https://app.pagescms.org): inloggen met GitHub en deze repository kiezen.
- Opslaan in het CMS = een commit op `main`, maar **géén build** (`ignore` in `netlify.toml`).
  Online zetten gaat met de knop **Site publiceren** in het CMS, of 's nachts vanzelf als er iets
  veranderd is (`.github/workflows/publiceren.yml`, via de build hook in secret `NETLIFY_BUILD_HOOK`).
  `/versie.txt` op de site toont welke commit online staat.
- Code-pushes bouwen wel automatisch.
- **Elk veld in `content/home.json` moet ook in `.pages.yml` staan**, anders verdwijnt het bij opslaan.
  Een nieuw veld: toevoegen in `content/home.json`, in `.pages.yml` en als `{{veld}}` in `src/index.html`.
- Een leeg verplicht veld laat de build mislukken; de vorige versie blijft dan online en er komt
  een melding "Publiceren is mislukt" onder Issues.

## Niet in het CMS
- De privacyverklaring (`public/privacy/index.html` en de pdf). Dat is een juridische tekst met een
  versienummer; pas pagina en pdf samen aan.
- De regel "Mootsie is gebouwd door Stichting Civinc, in samenwerking met Check je stem", de percentages in
  het matchvoorbeeld, de video en het deelplaatje (`public/og-image.jpg`).

## Eenmalig instellen
1. Netlify › project `sweet-bublanina-5e210c` › Project configuration › Build & deploy:
   koppel deze repository (branch `main`). De bouwinstellingen staan in `netlify.toml`.
2. Netlify › Build hooks: maak een hook aan en zet de URL als secret `NETLIFY_BUILD_HOOK`
   in GitHub (Settings › Secrets and variables › Actions).
3. Pages CMS: log in op app.pagescms.org en open deze repository.

## Links per motie

De deelknop in de app deelt links als `mootsie.nl/motie/<id>`. Met de app geïnstalleerd opent de telefoon die motie in de app. Zonder app stuurt `netlify.toml` de bezoeker door naar de homepage. Welke apps die links mogen openen, staat in `public/.well-known/apple-app-site-association` (iOS) en `public/.well-known/assetlinks.json` (Android).
