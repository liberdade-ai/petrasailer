# petrasailer.com

Website von Petra Sailer: Next.js, statisch exportiert, gehostet auf Netlify. Mit Petra auf Deutsch sprechen, per Du, ohne Fachjargon.

- `PRODUCT.md`: Angebot, Zielgruppe, Ton
- `FARBEN.md`: Gestaltung (Farben, Schriften, Glas, Fotos). Vor jeder sichtbaren Änderung lesen.

## Ablauf: immer erst Staging, dann live

Es gibt zwei Branches, beide baut Netlify nach einem Push automatisch, jeder in einem eigenen Netlify-Projekt (`petrasailer-entwurf` und `petrasailer`):

- `staging` → https://petrasailer-entwurf.netlify.app (Vorschau, für Google gesperrt, ohne Statistik)
- `production` → https://petrasailer.com (live). Einen Branch `main` gibt es nicht.

**Änderung machen**

1. `git status` prüfen. Offene Änderungen nie verwerfen, sondern mit Petra klären.
2. `git switch staging` und `git pull --ff-only`
3. Ändern, dann `npm run lint`, `npm run build` und `npm run seo:check`
4. Committen und `git push origin staging`
5. Petra den Staging-Link geben und auf ihre Freigabe warten

**Live schalten, nur wenn Petra es ausdrücklich sagt**

1. `git fetch origin`, dann `git switch production` und `git pull --ff-only`
2. `git merge --ff-only staging` und `git push origin production`
3. petrasailer.com prüfen, danach `git switch staging`

**Regeln**

- Nie direkt auf `production` arbeiten oder committen.
- Nie `git push --force`, nie `git reset --hard` ohne Petras Zustimmung.
- Klappt `--ff-only` nicht, sind die Branches auseinandergelaufen: anhalten, erklären, dann gemeinsam lösen.
- Christian arbeitet gelegentlich auch an diesem Repo, deshalb vor jeder Arbeit pullen.
- Die Buchungsknöpfe auf Staging sind echt (Digistore24, TidyCal). Beim Testen nichts abschicken.
- Texte, Preise und Kundenstimmen nur ändern, wenn Petra es möchte. Nichts erfinden.
