# Wie wijkt?

Speel de quiz: https://fynnbermingham-dotcom.github.io/wie-wijkt/

Voorrangsquiz voor beginnende zeilers, op basis van het Binnenvaartpolitiereglement (BPR). Geen wedstrijdregels.

Tik op de boot die moet wijken. Daarna zie je de juiste manoeuvre, de regel in één zin en het artikel. Er zijn drie niveaus, een score en een overzicht van je fouten.

## Bestanden

- `index.html`: de pagina
- `engine.js`: maakt de situaties en leidt het antwoord af uit posities, koersen en wind
- `test/`: `node test/engine.test.js 200` controleert de situaties, `node test/ui.test.js` speelt de quiz in een browser (heeft Playwright nodig)

Er is geen bouwstap: open `index.html` in een browser.

## Artikelen

| Situatie | BPR |
|---|---|
| Zeil aan verschillende kanten | 6.17 lid 6 onder a |
| Loef en lij | 6.17 lid 6 onder b |
| Oplopen | 6.01, 6.09 lid 1 en 6.10 |
| Stuurboordzijde volgen | 6.17 lid 2 |
| Zeil en motor | 6.17 lid 9 |

De tekst is gelezen via maxius.nl (versie 17 juni 2026) en nog niet vergeleken met wetten.overheid.nl. Punten waar we niet zeker van zijn, staan onderaan de startpagina.
