# Watches by Marc

**Version 104 · veröffentlicht am 11. Dezember 2026 · Export vom 13. Dezember 2026**

Dieser Ordner ist die Wurzel des privaten Projekts [mdmwatches-design/Watches-by-Marc](https://github.com/mdmwatches-design/Watches-by-Marc). Die [bisherige Website](https://atelier-zeit-sammlung-1025.marc-c-schnieder.chatgpt.site/) ist zugriffsgeschützt. Ihr interner Projektname „Atelier Zeit“ ist historisch. Der veröffentlichte Quellstand ist `bd5d7dc91a3fb3a42b9a73a8f3c8965e7386157f`.

Die Website enthält ein CMS. Der Build allein zeigt ohne importierte Daten nur Beispielinhalte oder einen Datenbankfehler. Für die eigene Domain werden ein Worker mit Datenbank und Objektspeicher sowie eine sichere Anmeldung gebraucht. **Den Projektordner niemals als öffentliches Webverzeichnis freigeben.** Auch das eigenständige Ausliefern des Workers ohne vorgeschaltete Identitätsprüfung ist für den Produktivbetrieb ungeeignet.

## Lokal mit veröffentlichtem Inhalt starten

Eine frische Arbeitskopie verwenden. Git, Node.js ≥ 22.13 gemäß package.json und pnpm 11.25.0 werden vorausgesetzt. Getestet mit Node 24.24.0 und den vorhandenen Projektabhängigkeiten. Die Neuinstallation über das Netz wurde nicht separat verifiziert.

```sh
pnpm install --frozen-lockfile
pnpm build
node migration/restore.mjs --local
node migration/verify.mjs --local
pnpm start
```

Die vom Terminal ausgegebene lokale URL öffnen. Der Import ist nur einmal nötig. Er legt D1 und R2 unter `.wrangler/state` an. Bei vorhandenem Zustand bricht er ab. Vor einem neuen Import eine frische Kopie verwenden. Das Prüfprogramm läuft vor dem Serverstart und verwendet die Ursprungsadresse nur zur internen Simulation von Requests. Es stellt keine Verbindung zur Live-Seite her.

Für die Entwicklung den laufenden Server zuerst stoppen und `pnpm dev` verwenden. Das portable Entwicklungsprofil bietet auf Loopback eine simulierte Identität. Nur lokal kann man `ADMIN_BOOTSTRAP_EMAIL=seedy@sites.test` in einer ignorierten `.dev.vars` setzen und über `/signin-with-chatgpt?return_to=/admin` das CMS testen. Das Produktionsprogramm `pnpm start` simuliert keine Identität. Die lokale Testidentität nie in die Produktion übernehmen.

## Was wo liegt

| Pfad | Aufgabe |
| --- | --- |
| app/site-template.ts, app/site-response.ts | HTML-Grundgerüst, serverseitige Seitenauswahl, Sprach- und CMS-Daten, CSS-Reihenfolge |
| public/site-content.js, public/ | Einstieg, Interaktionen, Katalog, Galerie, Journal, Sprachmodule, CSS, Logos und Muster |
| app/admin/, app/api/admin/, lib/cms/ | Redaktion, Validierung, Vorschau, Veröffentlichung, Bild-Upload und Versionskontrolle |
| app/api/inquiries/, lib/inquiries/ | Anfragen mit optionalen Anhängen und Versand über Resend |
| worker/index.ts, vite.config.ts | Worker-Einstieg, Vinext, lokale Bindings, Cloudflare-Build |
| db/, drizzle/, .openai/hosting.json | D1-Schema, Migration und ursprüngliche Zuordnung von DB und BUCKET |
| snapshot/ | Veröffentlichte Inhalte, 15 Originalbilder, Medientabelle, Prüfsummen und Stand der Veröffentlichung |
| resources/ | Zusätzliche Kopien externer Fotos, Fonts, Lizenztexte und Quellenverzeichnis |
| migration/ | Getrennte lokale Import- und Prüfhilfen. Keine automatische Veröffentlichung |
| docs/original/ | Unveränderte frühere README und Git-Ignore-Regeln sowie SHA-256 aller 273 Quelldateien |
| docs/versionen.tsv | Zuordnung der 104 gespeicherten Versionen zu Commits und geänderten Dateien |
| design-reviews/, weitere ältere Markdown-Dateien | Historische Entwürfe und Prüfberichte. Maßgeblich sind Version 104 und DESIGN.md |

Die Laufzeit verwendet React 19.2.6, Vinext 1.0.0-beta.5, Next 16.3.4 als Abhängigkeit, Vite 8.0.13, TypeScript, Drizzle und Wrangler 4.92.0. Alle aufgelösten Paketversionen stehen in pnpm-lock.yaml. Die npm-Bezeichnung des ursprünglichen Starters bleibt erhalten.

## Routen und Daten

- `/` zeigt Hero und Katalog. `/boutique` leitet mit Status 307 auf `/#uhren` weiter. Parameter bleiben erhalten.
- `/uhren/:id` und `/boutique/:slug` öffnen die Produktansicht. `/journal`, `/journal/:slug`, `/about` und `/anfragen` sind eigene Seiten. `/kabinett/:slug` benötigt ein als Kabinettporträt markiertes Objekt.
- Die Sprache folgt `?lang=de` bzw. `?lang=en` und dem Cookie `mdm_language`. Der englische Stand entsteht aus Wörterbuch, CMS und Übersetzungslogik.
- `/media/:id` liefert Bilder aus BUCKET. `/admin`, die Prüfseiten und die Admin-API setzen die passende Anmeldung voraus. `?preview=1` ist geschützt.
- D1 speichert die redaktionelle Revision in `cms_content`, Medienmetadaten in `cms_media` und die Kontobindung in `cms_owner`. Beim Import startet der Entwurf als Kopie der Veröffentlichung. Ein separater älterer Arbeitsstand wird damit nicht wiederhergestellt.
- Die Anwendung erzeugt bei konfiguriertem Versand die Tabelle `inquiry_limits`. Der Live-Endpunkt meldete beim Export `ready: false`. Es wurde keine Anfrage verschickt.

## Übernahme in GitHub

Im privaten Ziel besteht bereits der Branch `main` mit einer kurzen README. Das Archiv enthält keine Git-Historie. Das Ziel klonen, einen Arbeitsbranch erstellen und den **Inhalt** dieses Ordners einschließlich der Punktdateien in die Arbeitskopie kopieren. Der Ordner `.git` des Klons bleibt bestehen. Die neue README ersetzt den Platzhalter im Arbeitsbranch. Keine Entwurfs-JSON, Zugangsdaten oder weiteren Uploads hinzufügen.

```sh
git clone https://github.com/mdmwatches-design/Watches-by-Marc.git
cd Watches-by-Marc
git switch -c import/version-104
# Jetzt den entpackten Ordnerinhalt in diese Arbeitskopie kopieren.
git add --all
git diff --cached --stat
git status --short
# Nach Prüfung der Dateien
git commit -m "Watches by Marc – Version 104 mit veröffentlichten Inhalten"
git push -u origin import/version-104
```

Den Branch über einen Pull Request prüfen. Die Originalfotos können Kamera- und Aufnahmemetadaten enthalten. Das Repository privat halten. Die Daten in Git sind eine Momentaufnahme. Künftige CMS-Änderungen in DB und BUCKET separat und gemeinsam sichern.

## Tests und Hosting

```sh
node --test tests/*.test.mjs
pnpm exec tsc --noEmit
pnpm build
node tests/cms.integration.mjs
node migration/verify.mjs
```

Der letzte Test lädt den Snapshot in einen flüchtigen lokalen Worker. Er prüft die historische Referenz und soll bei späteren absichtlichen Änderungen Abweichungen melden. Für eine geplante Migration [Betriebsanleitung](docs/BETRIEB.md), [Exportprotokoll](docs/EXPORT.md), [Design](DESIGN.md), [Regeln für KI](AGENTS.md) und [Historie](CHANGELOG.md) beachten.
