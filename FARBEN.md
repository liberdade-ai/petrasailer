# Gestaltung: Farben, Schriften, Glas

Stand: 31. Dezember 2026. Neue Gestaltung aller Seiten, von Petra freigegeben. Die Farben kommen aus dem Sofafoto: Petrol vom Bild, Greige vom Sofa, dazu Petras Beere zum Handeln.

Leitgedanke: ruhig, hochwertig, persönlich. Petra trägt die Seite, große Porträts statt runder Avatare. Alle Werte stehen als Variablen oben in `app/(website)/klarheitssitzung/page.module.css` (`.page`), die gemeinsame Gestaltung aller Seiten.

## Farben

| Name | Hex | Einsatz |
| --- | --- | --- |
| Papier | `#FCFCFB` | Grund aller Seiten |
| Petrol | `#0F4C55` | Überschriften, Leitsätze, Menüknopf, Fußzeile |
| Helleres Petrol | `#4A7379` | Kursiver Teil der Überschriften |
| Beere | `#9E2A5B` | Knöpfe zum Handeln (Verlauf `#AE3368` bis `#942454`), Unterschrift „Petra“, Ziffern |
| Text | `#1B2F33` | Fließtext |
| Nebentext | `#485A5D` | Kleinere, leisere Texte |
| Nebel | `#E4ECEB` | Kleine Flächen |
| Lichtfläche kühl / warm | `--light-cool`, `--light-warm` | Abgerundete Abschnitte mit weichem Verlauf in Petrol und Sand |

Kontrast auf Papier: Text 13,6 : 1, Nebentext 7,1 : 1, Petrol 9,4 : 1, helleres Petrol 5,1 : 1, Weiß auf der hellsten Knopffarbe 6,0 : 1. Der übliche Mindestwert ist 4,5 : 1.

## Schriften

- Überschriften, Leitsätze, Zitate und Preise: Newsreader, sehr leicht. In Überschriften ein gerader und ein kursiver Teil (`<em>`), der kursive im helleren Petrol.
- Fließtext, Knöpfe und Menü: Instrument Sans. Keine Versalien außer im Logo.
- Beide liegen lokal in `public/fonts/`, keine Verbindung zu Google Fonts.
- Literata und Figtree hat Petra am 30. Oktober 2026 abgewählt.
- Logo: „Petra Sailer“ in Newsreader, „DEM EIGENEN FOLGEN“ in Instrument Sans, Aufbau und Größe unverändert.

## Regeln

- Beere nur zum Handeln, Petrol für Halt. Der zweite Weg neben dem Hauptknopf ist ein heller Knopf mit feinem Rand.
- Glas nur dort, wo wirklich etwas dahinterliegt: Menü, Karte auf dem Foto, Karte auf Petras Bild, Karten auf den Lichtflächen.
- Farbflächen, Fotos und Fußzeile sind abgerundet und haben denselben Abstand zum Bildschirmrand (`--inset`). Text steht auf einer gemeinsamen Linie (`--edge`).
- Auf dem iPad bewusst mehr Seitenrand.
- Keine große dunkle Fläche in der Seitenmitte. Dunkel ist nur die Fußzeile.
- Keine Pfeile in Knöpfen, keine verspielten Bildideen.

## Fotos

- Startseite oben: `petra-sailer-sofa.jpg`, am Computer im großen Ausschnitt 4:5 (Petras Wahl, 31. Dezember 2026), darauf eine Kundenstimme auf Glas. „Ich bin Petra.“: `petra-sailer-felswand.jpg`
- Startseite, „etwas Größeres vorhast / Sprich mich an“: `petra-sailer-sprich-mich-an.jpg` (seit 31. Dezember 2026, von Petra geschickt)
- Startseite, Leitsatz „Dem Eigenen Folgen.“: Petras Bild `petra-bild-auge.jpg`. Ein Ausschnitt davon liegt hinter den Gedanken auf Klarheitssitzung, Kontakt und Kennenlernen.
- Über mich oben: `petra-sailer-balkon.jpg`, bei den Ausbildungen `petra-sailer-ueber-mich-jeans.jpg`
- Klarheitssitzung, „Ich bin Petra.“: `petra-sailer-hero.jpg`
- Kennenlernen zu „Wirklich Deins“: `petra-sailer-ueber-mich-lachend.jpg`
- Gruß unten auf allen Seiten: `petra-sailer-gruss-lachend.jpg`. Er ist Petras Absender und überall gleich.
- `petra-sailer-start.jpg` nicht mehr verwenden, hat eine Freundin als überfordernd empfunden.

## Frühere Fassungen

Das warme Farbschema vom 25. November 2026 (Sand, Gold, Pink, Georgia) steht in der Git-Geschichte bis Commit 21c4b38, ebenso die Fassungen davor.

## Vorschaubilder beim Teilen

Seit 4. Dezember 2026 (`public/og-*-warm.png`, 1200 × 630): warmes Weiß, Überschrift in Petrol mit kursivem Wort im helleren Petrol, kleine Zeile oben in Pink, Band unten in Sand mit Logo in Petrol und „DEM EIGENEN FOLGEN“ in Button-Pink, rechts `petra-sailer-balkon.jpg` im reinweißen Kreis. Alle fünf Bilder gleich, nur die Texte unterscheiden sich (Petras Wahl: einfarbig Sand statt Petrol-Band). Quelle: scratchpad og8/make.py.

Diese Bilder zeigen noch das Farbschema vom 25. November 2026.
