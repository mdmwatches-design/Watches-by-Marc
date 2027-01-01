# Watches by Marc

**Version 171 · privat aktiviert am 1. Januar 2027 · Landingpage**

`/` zeigt die Startseite, `/boutique` die Uhrenauswahl. Die Startseite verwendet veröffentlichte CMS-Daten. Chrono24 und Instagram unter Startseite → Mehr entdecken pflegen. Ohne gültige HTTPS-Profiladressen bleiben die Karten als „Demnächst verfügbar“ sichtbar.

Die Gestaltungsänderung ist in [DESIGN.md](DESIGN.md) dokumentiert. Die CMS-Sicherung und die historischen Prüfsummen gehören weiterhin zum [ursprünglichen Export V104](https://github.com/mdmwatches-design/Watches-by-Marc/tree/fba190f50f59eece32789bab586d99c7e98fb2a8).

Dieser Ordner ist die Wurzel des privaten Projekts [mdmwatches-design/Watches-by-Marc](https://github.com/mdmwatches-design/Watches-by-Marc). Die [bisherige Website](https://atelier-zeit-sammlung-1025.marc-c-schnieder.chatgpt.site/) ist zugriffsgeschützt. Ihr interner Projektname „Atelier Zeit“ ist historisch. Der ursprüngliche Sites-Commit des Exports ist `bd5d7dc91a3fb3a42b9a73a8f3c8965e7386157f`.

Die Website enthält ein CMS. Der Build allein zeigt ohne importierte Daten nur Beispielinhalte oder einen Datenbankfehler. Für die eigene Domain werden ein Worker mit Datenbank und Objektspeicher sowie eine sichere Anmeldung gebraucht. **Den Projektordner niemals als öffentliches Webverzeichnis freigeben.** Auch das eigenständige Ausliefern des Workers ohne vorgeschaltete Identitätsprüfung ist für den Produktivbetrieb ungeeignet.

## Lokal mit veröffentlichtem Inhalt starten

Eine frische Arbeitskopie verwenden. Git, Node.js ≥ 22.13 gemäß package.json und pnpm 11.25.0 werden vorausgesetzt. Getestet mit Node 24.24.0 und den vorhandenen Projektabhängigkeiten. Die Neuinstallation über das Netz wurde nicht separat verifiziert.

```sh
pnpm install --frozen-lockfile
pnpm build
node migration/restore.mjs --local
pnpm start
```

Die vom Terminal ausgegebene lokale URL öffnen. Der Import ist nur einmal nötig. Er legt D1 und R2 unter `.wrangler/state` an. Bei vorhandenem Zustand bricht er ab. Vor einem neuen Import eine frische Kopie verwenden. Die Änderungen an der Oberfläche benötigen keine erneute Datenübernahme.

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
| docs/versionen.tsv | Zuordnung der ersten 104 gespeicherten Versionen zu Commits und geänderten Dateien |
| design-reviews/, weitere ältere Markdown-Dateien | Historische Entwürfe und Prüfberichte. Maßgeblich sind Version 161 und DESIGN.md |

Die Laufzeit verwendet React 19.2.6, Vinext 1.0.0-beta.5, Next 16.3.4 als Abhängigkeit, Vite 8.0.13, TypeScript, Drizzle und Wrangler 4.92.0. Alle aufgelösten Paketversionen stehen in pnpm-lock.yaml. Die npm-Bezeichnung des ursprünglichen Starters bleibt erhalten.

## Routen und Daten

- `/` beginnt mit dem Boutique-Titel, der Themenzeile und dem Katalog. Nach dem Angebotshinweis folgt direkt die Fußzeile. Die Geschichte steht vollständig unter `/about` und wird im CMS unter About gepflegt. `/boutique` leitet mit Status 307 auf `/#uhren` weiter. Parameter bleiben erhalten.
- `/uhren/:id` und `/boutique/:slug` öffnen die Produktansicht. `/journal`, `/journal/:slug`, `/about` und `/anfragen` sind eigene Seiten. `/kabinett/:slug` benötigt ein als Kabinettporträt markiertes Objekt.
- Die Sprache folgt `?lang=de` bzw. `?lang=en` und dem Cookie `mdm_language`. Der englische Stand entsteht aus Wörterbuch, CMS und Übersetzungslogik.
- `/media/:id` liefert Bilder aus BUCKET. `/admin`, die Prüfseiten und die Admin-API setzen die passende Anmeldung voraus. `?preview=1` ist geschützt.
- D1 speichert die redaktionelle Revision in `cms_content`, Medienmetadaten in `cms_media` und die Kontobindung in `cms_owner`. Beim Import startet der Entwurf als Kopie der Veröffentlichung. Ein separater älterer Arbeitsstand wird damit nicht wiederhergestellt.
- Die Anwendung erzeugt bei konfiguriertem Versand die Tabelle `inquiry_limits`. Der Live-Endpunkt meldete beim Export `ready: false`. Es wurde keine Anfrage verschickt.

## Inhalte pflegen

Unter `/admin` auf „Startseite“ klicken, um die Überschrift der Boutique und die drei Hinweise zu bearbeiten. Die Übersicht verlinkt außerdem direkt zu Uhren und Artikeln. Alle Einträge einschließlich Entwürfen sind über Boutique und „If you would ask me“ erreichbar. Die jeweilige Seite enthält auch ihre Such- und Einführungstexte. FAQ und Kontakt befinden sich unter About. Die Mediathek zeigt hochgeladene Bilder. Fest mitgelieferte Fotos sind beim jeweiligen Eintrag zu finden.

Alle Uhren haben im Bereich „Die Uhr“ ein editierbares Preisfeld. Ohne Betrag erscheint „Preis auf Anfrage“ (englisch „Price on request“). Preis, Zustand und Verfügbarkeit werden einheitlich auf Karten, Detailseiten und in der Anfrage verarbeitet. Neue Uhren sind standardmäßig eigene Angebote; für bisherige Modellporträts können Daten und Preis gepflegt werden, und „Eigenes Angebot“ wird erst nach Prüfung von Uhr, Daten und Bildmaterial bestätigt. Bildquellen historischer Modellporträts sind gegebenenfalls intern hinterlegt.

„Entwurf speichern“ sichert den gesamten Bearbeitungsstand. Die Vorschau öffnet die zuletzt gespeicherte Fassung für den gewählten Bereich. Bei Uhren ist die Detailvorschau erst möglich, wenn „Auf der Website anzeigen“ im gespeicherten Entwurf gesetzt ist. Ein gespeicherter Artikel lässt sich auch als Entwurf einzeln prüfen. „Website aktualisieren“ übernimmt nach Bestätigung alle vorgemerkten Änderungen gemeinsam. Die Zugriffsrechte der Website bleiben dabei erhalten.

Frühere Bereiche wie die Hero-Bildfolge und das Uhrenkabinett sind aus der Bedienoberfläche entfernt. Bestehende Felder und Datensätze bleiben im CMS erhalten. Der JSON-Export am Seitenende enthält auch diese Daten und die Bildverweise. Die eigentlichen Bilddateien sind separat zu sichern.

## Entwicklung

Die Gravur im Journal entsteht direkt im Browser über `public/guilloche.mjs`. Kopf- und Fußzeile sowie die About-Seite nutzen die SVG-Kacheln in `public/ornaments/`. Für diese Elemente sind keine neuen Pakete, Medien-Uploads oder Umgebungsvariablen nötig.

Zuerst die Website bearbeiten und prüfen. Nach jeder freigegebenen Aktivierung den aktiven Stand im bestehenden privaten Repository auf `main` sichern und den übertragenen Stand prüfen. Der Ablauf steht in [AGENTS.md](AGENTS.md), Abschnitt 11. Der Abgleich erfolgt beim jeweiligen Auftrag. Eine automatische Synchronisierung ist nicht eingerichtet.

Die vier Modellporträts verwenden je fünf Fotos unter `public/collection/`. Die Zuordnung in `lib/cms/collection.ts` greift nur bei den passenden ursprünglichen Demo-Einträgen. Die Breitling verwendet weiterhin die CMS-Fotos. Vor einer öffentlichen Nutzung der Fremdfotos die Nutzungsrechte klären. Der historische CMS-Export bleibt auf Version 104. Die Originalfotos können Kamerametadaten enthalten. Das Repository privat halten. Der Snapshot ist eine Momentaufnahme. Künftige CMS-Änderungen in DB und BUCKET separat und gemeinsam sichern.

## Tests und Hosting

```sh
node --test tests/*.test.mjs
pnpm exec tsc --noEmit
pnpm build
node tests/cms.integration.mjs
```

Der zusätzliche Befehl `node migration/verify.mjs` ist für die unveränderte Exportversion 104 vorgesehen. Er prüft auch den damaligen Quellcode und meldet in Version 161 erwartungsgemäß Änderungen am Quellcode und der Startseite. Die historischen Prüfsummen bleiben erhalten. Für eine geplante Migration [Betriebsanleitung](docs/BETRIEB.md), [Exportprotokoll](docs/EXPORT.md), [Design](DESIGN.md), [Regeln für KI](AGENTS.md) und [Historie](CHANGELOG.md) beachten.


### Version 163 – Journal

Zentrale Artikelvorlage mit einem Titelmotiv, geprüfter Bildfreigabe im CMS und responsiver Lesetypografie. Siehe [Journal-Standard und Bildrechte](docs/editorial-policy.md). Ungeprüfte Artikelbilder werden nicht ausgeliefert; die Originale verbleiben im CMS. Site-Quellcommit `8cc12749fe86d08e1cd21147fcb5cb89b2875bfa`. 175 Einzeltests, TypeScript, Produktionsbuild und 380 CMS-Integrationsprüfungen erfolgreich; private Aktivierung bestätigt. Einsteigerguide im Desktop-Browser visuell geprüft.
