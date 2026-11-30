# Ohm Sweet Home — ohmsweethome.eu

Website voor **Ohm Sweet Home** — Sound Journeys & Experiences.

## Structuur (multi-page)
- `index.html` — homepage: gouden-druppel-hero met gecentreerd logo, titel "Sound Journeys Experiences" + scheidingslijn, introductietekst, drie knoppen (Team Experiences / Events / Private Sessions), About Us, The Benefits of Sound Healing, contact
- `team-experiences/index.html` — Team Experiences → ohmsweethome.eu/team-experiences/
- `events/index.html` — Events (Sound Journeys & Concerts) → ohmsweethome.eu/events/
- `private-sessions/index.html` — Private Sessions → ohmsweethome.eu/private-sessions/
- `assets/css/style.css` — brand stylesheet (bordeaux #5D1837, champagne #B49D6B, warm white #F7F5F0)
- `assets/js/main.js` — navigatie, scrollspy (alleen hash-links), reveal-animaties, formulieren
- `assets/logo.svg` / `assets/logo-light.svg` — haarscherp SVG-logo
- `assets/images/` — web-geoptimaliseerde afbeeldingen

## Foto's die nog moeten worden toegevoegd
Zoek de placeholder-blokken (gemarkeerd met TODO(photo)) en vervang die 1-op-1:
1. Alchemia-foto — Hero & Ariel samen met de volledige sound-healingopstelling → homepage, About Us
2. Mind Buddies-foto (ruimte van Sophia) → homepage, About Us
3. Borgerhoop-foto (als muzikanten) → events-pagina
4. Wellness-foto (vrouw op massagetafel met klankschalen op haar lichaam) → private-sessions-pagina

## Lokaal draaien
```
python3 -m http.server 8000
```
→ http://localhost:8000 (paden zijn root-relatief: serveer vanuit de repo-root)

Afbeeldingen: © Ohm Sweet Home (eigen foto's) + Unsplash (rechtenvrij, sfeerafbeeldingen).
