# Maison de Marc – Deployment Readiness

Stand: 8. November 2026. **Build erfolgreich; Produktionsfreigabe noch ausstehend. Kein Deployment im Rahmen dieses Audits.**

## Technische Voraussetzungen

Node gemäß `package.json` mindestens 22.13.0; Auditlauf mit Node 24.22.1. pnpm-Version aus `packageManager` verwenden, Lockdatei beibehalten. Vinext/Vite bauen den Cloudflare Worker unter `dist/server/index.js`; klassische Node-/Next-Serverbereitstellung ist kein gleichwertiger Ersatz.

### Bindings und Umgebungsvariablen

| Name | Zweck | Erforderlich |
| --- | --- | --- |
| `DB` | Cloudflare D1, bestehende CMS-Tabellen | ja |
| `BUCKET` | Cloudflare R2, Originalfotos | ja |
| `ADMIN_BOOTSTRAP_EMAIL` | Einmalige Bindung an bestätigtes ChatGPT-Ownerkonto | beim erstmaligen Owner-Setup |
| `RESEND_API_KEY` | Mailproviderzugang, nur Worker-Secret | für Versand |
| `INQUIRY_FROM_EMAIL` | Vom Provider verifizierter Absender | für Versand |
| `settings.inquiryEmail` | Empfänger in CMS einstellen und veröffentlichen | für Versand |
| `CONNECTORS` | Vorhandene requestgebundene Integrationsgrundlage | kein fachlicher Bedarf für Boutique/Anfragen festgestellt |

Keine geheimen Werte in Repository, Export, Frontend oder Dokumentation eintragen. Letzter bekannter Mail-Konfigurationsstand war unvollständig; in diesem Audit nicht erneut produktiv ausgelesen. Der aktuelle Eingangstest ist zwingend. `/api/inquiries` GET liefert nur einen Bereitschaftsindikator; dieser ersetzt keinen Zustelltest.

Auth hängt von der Sites-Infrastruktur ab. Fremde Identitätsheader dürfen niemals direkt als vertrauenswürdig an den Worker gelangen. Bei Fremdhosting muss vor öffentlichem Betrieb ein gleichwertiger verifizierter Authentifizierungsweg eingerichtet werden. Lokale Testheader sind ausschließlich Testfixtures.

## Lokal prüfen

```sh
pnpm install --frozen-lockfile
node --test tests/*.test.mjs
node node_modules/typescript/bin/tsc --noEmit
pnpm lint
pnpm build
node tests/cms.integration.mjs
```

In der aktuellen Sites-Umgebung wurde der vorhandene `build-site.mjs`-Helper verwendet. Integrationstests laden den gebauten Worker in Miniflare und erzeugen isolierte D1/R2-Ressourcen; sie greifen nicht auf produktive Daten zu. Ein echter lokaler Verwaltungsbetrieb benötigt initialisierte lokale DB und die vorgesehene lokale Authintegration. Nie Auth-Testheader öffentlich freischalten.

## Geprüfter Stand

- 67 Tests und 100 Integrationschecks bestanden.
- TypeScript ohne Fehler; Produktionsbuild erfolgreich.
- ESLint bleibt rot: 2 React-Regelbefunde, 13 Warnungen; Details im Audit.
- Visuelle/Browser-/Touch-Prüfung blockiert durch fehlenden Sites-Preview-Relay.
- Kein Lighthouse, keine realen Core-Web-Vitals, kein Screenreader-Test.
- Keine aktuelle vollständige Dependency-CVE-Prüfung, kein externer Penetrationstest.
- Kein echter Mailversand, keine Prüfung des Empfängerpostfachs.

## Vor öffentlichem Produktivstart

1. Mail-Secrets und verifizierte Domain einrichten; Empfänger im CMS veröffentlichen. Mit genehmigter Testanfrage Kauf/Verkauf inkl. Fotoanhängen und Rückantwortadresse bis zum tatsächlichen Posteingang prüfen. Providerfehler und Wiederholungen testen.
2. Datenschutzinformationen, Einwilligung und Aufbewahrung mit zuständiger fachlicher/rechtlicher Stelle abstimmen. Keine vollständige rechtliche Konformität behauptet.
3. Owner-Zugriff und Headerbereinigung beim Hosting bestätigen. Ratebegrenzung mit tatsächlicher IP-Weitergabe prüfen; fehlende IP würde alle Anfragen in denselben Bucket zählen.
4. D1 und R2 sichern, Restore in separater Umgebung nachweisen. `inquiry_limits` künftig in Schema/Migration kontrolliert aufnehmen; dafür kein Produktions-DDL aus diesem Audit ausführen.
5. Übersetzungs-Overrides auf private/unveröffentlichte Texte prüfen; EN-Inhalte vervollständigen. Admin bleibt derzeit deutsch.
6. Offene Lintbefunde und Upload-Dekodierungs-/Pixelgrenzen bearbeiten; Lockfile gegen aktuelle Sicherheitsmeldungen prüfen.
7. Browsermatrix: 320/390/430, 768/1024, 1280/1440/1920 CSS-Pixel. Navigation, Filter, Formularfehler, Galerie, Lightbox, Sticky-Textende, Tastatur, lange Texte, Reduced Motion und kein Seitenoverflow überprüfen. Keine dieser Breiten wurde im Audit visuell abgenommen.
8. Vor öffentlicher Indexierung Produkt-SSR, individuelle Metadaten, hreflang/Canonicals und Sitemap ergänzen und validieren. Private Site nicht unbemerkt veröffentlichen.

## Kontrollierte Veröffentlichung nach Freigabe

Änderungen diffen, offenen Stand entscheiden, Tests/Build mit unverändertem Quellstand wiederholen. Vorhandenen Sites-Projektbezug und private Zielgruppe erhalten. Über den vorhandenen Quellcode-/Paketworkflow eine nachvollziehbare Version erzeugen. Erst nach ausdrücklicher Deploymentfreigabe veröffentlichen. Keine Änderungen an DNS, Hostingparametern oder Zielgruppe als Nebenwirkung.

## Backup und Rollback

Vor Freigabe die aktuelle Deploymentversion, Source-Commit, D1-Sicherung und R2-Inventar/Objektkopien gemeinsam dokumentieren. Ein CMS-JSON-Export allein ist **kein vollständiges Backup**: Originalbilder und Owner-/Systemtabellen fehlen.

Dieser Patch benötigt keine Schemaänderung. Code-Rollback auf die zuletzt bereitgestellte Version ist deshalb ohne Rückmigration möglich. Bei separaten späteren Contentänderungen stellt ein Code-Rollback keine früheren Inhalte wieder her; D1/R2 müssen konsistent separat wiederhergestellt werden. Restore nie zuerst auf Produktion erproben. Aufbewahrung und Zugriff auf Backups beschränken, da sie nicht veröffentlichte Inhalte enthalten können.

Der Audit hat weder Backups erstellt noch Wiederherstellung oder produktive Migrationen ausgeführt. Diese Schritte sind offene Betriebsaufgaben.
