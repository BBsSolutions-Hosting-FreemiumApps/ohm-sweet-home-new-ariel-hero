# Ohm Sweet Home — ohmsweethome.eu

Website voor **Ohm Sweet Home** — Sound Journeys & Experiences.

## Structuur (multi-page)
- `index.html` — redirect-pagina: stuurt bezoekers direct door naar `team-experiences/` (Team Experiences is sinds 11-12-2026 de landingspagina)
- `team-experiences/index.html` — Team Experiences, de landingspagina (hero met quote, offering, contact) → ohmsweethome.eu/team-experiences/
- `events/index.html` — Gallery (fotoblok, In Motion-video's, Sound Journeys & Concerts) → ohmsweethome.eu/events/
- `private-sessions/index.html` — Private Sessions → ohmsweethome.eu/private-sessions/
- `about-us/index.html` — About Us (Hero & Ariël) → ohmsweethome.eu/about-us/
- `assets/css/style.css` — brand stylesheet (bordeaux #5D1837, champagne #B49D6B, warm white #F7F5F0)
- `assets/js/main.js` — navigatie, scrollspy (alleen hash-links), reveal-animaties, formulieren
- `assets/logo.svg` / `assets/logo-light.svg` — haarscherp SVG-logo
- `assets/images/` — web-geoptimaliseerde afbeeldingen

## Foto's die nog moeten worden toegevoegd

Let op (11-12-2026): de homepage is een redirect naar `team-experiences/` geworden. De oude homepage-secties zijn daardoor niet langer bereikbaar op een live pagina; About Us heeft sinds 11-12-2026 een eigen pagina (`about-us/`, met de bestaande portretfoto's van Ariël en Hero). The Benefits of Sound Healing is op dit moment nergens bereikbaar.
Zoek de placeholder-blokken (gemarkeerd met TODO(photo)) en vervang die 1-op-1:
1. Alchemia-foto — Hero & Ariel samen met de volledige sound-healingopstelling → about-us-pagina
2. Mind Buddies-foto (ruimte van Sophia) → about-us-pagina
3. Borgerhoop-foto (als muzikanten) → events-pagina
4. Wellness-foto (vrouw op massagetafel met klankschalen op haar lichaam) → private-sessions-pagina

## Lokaal draaien
```
python3 -m http.server 8000
```
→ http://localhost:8000 (paden zijn root-relatief: serveer vanuit de repo-root)

Afbeeldingen: © Ohm Sweet Home (eigen foto's) + Unsplash (rechtenvrij, sfeerafbeeldingen).
