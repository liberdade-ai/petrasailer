# Petra Sailer

Die öffentliche Website von Petra Sailer ist eine vollständig statisch
exportierte Next.js-App-Router-Anwendung für Netlify.

## Entwicklung

```bash
npm install
npm run dev
```

`npm run build` erzeugt die deploybaren HTML-, CSS-, JavaScript- und Bilddateien
in `out/`. Netlify veröffentlicht diesen Ordner direkt.

## Staging und Live

| Branch | Adresse | Zweck |
| --- | --- | --- |
| `staging` | https://staging--petrasailer.netlify.app | Änderungen ansehen und freigeben |
| `production` | https://petrasailer.com | Live |

Jeder Push auf einen der beiden Branches wird von Netlify automatisch gebaut.
Änderungen gehen immer zuerst auf `staging` und erst nach Freigabe auf
`production`. Der genaue Ablauf steht in `CLAUDE.md`. Staging ist für
Suchmaschinen gesperrt und zählt nicht in Umami.
