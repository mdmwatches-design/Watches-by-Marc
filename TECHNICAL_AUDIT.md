# Maison de Marc – Technischer Audit

Stand: 8. November 2026. Basis: Commit `ae98ddb5b2c6706c9f07f0be070eb54e94921fca`, ergänzt um lokale Auditkorrekturen. Kein Deployment, keine Produktionsdatenänderung, keine Hosting-/DNS-Änderung.

## Ergebnis und Aussagegrenzen

Die vorhandene Architektur ist für eine kleine kuratierte Boutique grundsätzlich kohärent. Ein Neuaufbau ist nicht begründet. 67 automatisierte Tests, 100 Integrationsprüfungen und der Produktions-Build bestehen. Eine uneingeschränkte Produktionsfreigabe wird **nicht** erteilt. Browserprüfung, tatsächlicher Mail-Eingang, Wiederherstellung produktiver Backups und Prüfung der Hosting-Vertrauensgrenze fehlen. Kein vollständiger Penetrationstest oder ASVS-Zertifizierungsnachweis.

Die jüngste explizite Entscheidung gilt: separate Produktdetailseiten, keine Inline-Detailkarten unter dem Raster. Der Audit hat diese nicht wieder eingeführt.

## Architekturübersicht

| Schicht | Tatsächliche Umsetzung | Einordnung |
| --- | --- | --- |
| Laufzeit | Cloudflare Worker, `worker/index.ts` | Vinext Fetch-Handler; requestgebundene Connector-Unterstützung vorhanden, kein aktiver fachlicher Connector im Boutique-Fluss |
| Build | Vite 8, Vinext 1.0.0-beta.5, Cloudflare-Vite-Plugin, Sites-Buildintegration | Aktiver Build; keine klassische Next.js-Serverbereitstellung |
| Framework | React 19; Next 16 als installierte Kompatibilitätsgrundlage | Next-Imports für Metadaten/Header/Navigation, App-Router-Dateistruktur; `next.config.ts` praktisch leer |
| Öffentliche Seiten | `app/*/route.ts`, `app/site-response.ts`, `app/site-template.ts` | HTML-Routen; serverseitige Artikel, Kabinett, About, Anfragen; Boutique/Produktansicht weitgehend clientseitig montiert |
| Interaktion | native ES-Module in `public/` | Galerie, Filter, Lightbox, manuelle Flip-Karten, Karussells; keine neue Carousel-Bibliothek |
| Verwaltung | React in `app/admin/`, Fetch gegen Admin-API | Gemeinsamer Content-State, Entwurf, explizite Veröffentlichung, Versionskonflikte |
| Daten | Cloudflare D1: Owner, Content-Snapshot, Medienmetadaten; R2: Bilddateien | `lib/cms/server.ts` nutzt vorbereitete SQL-Anweisungen direkt |
| ORM | Drizzle-Schema und Migration, `db/index.ts` | Drizzle ist installiert und beschreibt das Schema; CMS-Laufzeitabfragen verwenden direkt D1, nicht den ORM-Wrapper |
| Validierung | Zod in `lib/cms/model.ts`, `lib/inquiries/model.ts` | Serverseitig; zusätzlich klientseitige Eingabehilfen |
| Sprachen | `public/i18n/`, `?lang=de/en`, Cookie, CMS-Übersetzungen | Wörterbuch plus serverseitige und DOM-Übersetzung, keine separate englische Content-Datenbank |
| Mail | `app/api/inquiries/route.ts` → Resend | Persönliche Kauf-/Verkaufsanfrage, kein Checkout |
| Pakete | pnpm-Lockdatei, `packageManager` in package.json | Versionsstände erhalten; keine neuen Abhängigkeiten |

### Datenfluss

Admin-Anmeldung über Hosting → serverseitige Owner-Prüfung → validierter Entwurf in D1 → explizite Veröffentlichung in separatem Live-Snapshot → HTML/JSON-Ausgabe → native Browsermodule. Fotos werden mit generierter ID in R2 gespeichert und über kontrollierte `/media/:id`-Route ausgeliefert. Anfragen lösen ihre Produkt-ID erneut gegen den aktuellen Live-Bestand auf und übertragen den bestätigten Datensatz an Resend.

## Befunde nach Priorität

| ID / Priorität | Bestätigter Befund, Ursache und Ort | Maßnahme / Status | Risiko und Verifikation |
| --- | --- | --- | --- |
| A01 / P2 | Alte sichtbare Marke in Admin-Anmeldung, Sidebar, Root-Metadaten, HTML-Vorlage, Seed und Exportdateiname | Lokal auf Maison de Marc geändert | Keine gespeicherten Texte migriert. Quellsuche und Admin-Integration; bestehende Live-Daten weiterhin separat zu prüfen |
| A02 / P2 | `site-text-editor.tsx` schloss `cabinet` ausdrücklich aus; dessen Texte nicht auffindbar | Ausschluss entfernt, Gruppentypen ergänzt | Markenbereich bleibt absichtlich verborgen. Typecheck; visuelle Bedienprüfung offen |
| A03 / P2 | Admin-PUT verwendete `req.text()` vor Größenprüfung | Begrenztes Streaming in `lib/cms/request-body.ts`, 1.500.000 Byte Grenze | Große Mehrbyte-Dokumente können nun früher abgewiesen werden. Grenzwerte, UTF-8, Chunk-Abbruch getestet |
| A04 / P2 | JSON `null` verursachte Zugriff auf `input.content` und 500 statt Validierungsfehler | Objektprüfung vor Schema, Antwort 400 | Kein gültiger Speicherauftrag verändert; Integrationstest |
| A05 / P2 | Admin-Metadaten hatten keine noindex-Direktive; Entwurf-noindex nur für Artikel | Root-Admin-Metadaten noindex/nofollow; Header für sämtliche erfolgreichen Entwurf-HTML-Seiten | Kein Ersatz für Authentifizierung. Integration prüft Direktiven und Zugriffsschutz |
| A06 / P1 | Reale Anfragezustellung nicht nachgewiesen; letzter bekannter Konfigurationsstand ohne Mail-Secrets | Offen, kein automatisches Setzen von Secrets | Vor Start verifizierten Absender, Empfänger und Resend-Zugang konfigurieren und echte Zustellung testen. In diesem Audit Produktionskonfiguration nicht erneut ausgelesen |
| A07 / P1 vor Fremdhosting | `app/chatgpt-auth.ts` vertraut `oai-authenticated-*`-Headern | Hosting-Vertrauensgrenze dokumentiert; kein nachgewiesener Bypass auf Sites | Direkter öffentlich erreichbarer Worker ohne Headerbereinigung wäre unsicher. Hosting muss fremde Identitätsheader entfernen und vertrauenswürdig setzen |
| A08 / P2 | Gesamter Live-Content inklusive Übersetzungszuordnungen wird in HTML eingebettet | Architektur erhalten; Datenschutz-/Payload-Prüfpunkt offen | Übersetzungsquellen können zuvor unveröffentlichte Inhalte enthalten. Vor Veröffentlichung Overrides auf private Texte prüfen; künftig öffentliche Projektion der benötigten Übersetzungen mit Regressionstests |
| A09 / P2 | Produkt-/Boutique-HTML ohne JS enthält nicht die vollständige Produktdarstellung; mehrere Seiten teilen Basismetadaten | Offen | SEO und No-JS-Zugriff eingeschränkt. Serverseitige Produktprojektion ist gesonderter, größerer Schritt; keine neue Architektur im Audit |
| A10 / P2 | Kein Sitemap-/robots-Endpunkt; hreflang-Head-Tags nicht durchgängig; Artikel haben eigene SEO-Daten | Offen, für derzeit private Site kein Indexierungsversprechen | Vor öffentlichem Start konsistente Canonicals, Sprachvarianten, Sitemap nur veröffentlichter Seiten; keine öffentliche Freigabe vorgenommen |
| A11 / P2 | `inquiry_limits` wird bei Requests angelegt, fehlt im Drizzle-Schema/Migrationsverlauf | Offen, keine Produktionsmigration | Restore auf sauberer DB funktioniert erst durch Request-DDL. Später idempotente Migration plus Schemaeintrag und Restore-Test planen |
| A12 / P2 | Uploadprüfung prüft Signaturen und Größen, dekodiert/re-encodiert Bilder aber nicht vollständig | Teilweise abgesichert, kein bestätigter Exploit | Beschädigte Dateien und extreme Bilddimensionen bleiben möglich. Sichere Bildverarbeitung mit Pixelgrenzen vor öffentlichem Uploadbetrieb prüfen |
| A13 / P2 | `app/admin/ui.tsx`: zwei ESLint-Fehler (`set-state-in-effect`, `refs`) | Offen, keine pauschale Regelabschaltung | Initiales reload setzt synchron busy; Ref-Befund betrifft Handler in Render-Hilfsfunktion, kein nachgewiesener Ref-Zugriff beim Rendern. Refactoring mit Admin-Browsertests erforderlich |
| A14 / P2 | Unbekannte redaktionelle Texte bleiben in DE, Admin ist DE; Übersetzungen sind explizit zu pflegen | Bestehende Semantik erhalten | Vollständige EN-Ansicht hängt von gepflegten Inhalten ab; keine künstlich behauptete vollständige Übersetzung |
| A15 / P2 | HTML und Medien `no-store`, viele globale CSS-Dateien, vollständige Bilder statt Varianten | Offen | Gute Entwurfsisolation, aber zusätzliche Requests/Bandbreite. Kein Cache ohne Publikations-/Zugriffskonzept einschalten |
| A16 / P3 | Lange komprimierte Modulzeilen, generische Entry-Struktur, umfangreiche Starter-Komponenten | Technische Altlasten, nicht ungeprüft entfernt | Schrittweise formatieren/extrahieren; Größenmessungen und Importgraph vor Bibliotheksentfernung |
| A17 / P2 | Integrationstest erwartete veralteten Admin-Text „Startseite“ | Auf aktuelle Shell „Seitentexte“ korrigiert, Brandingassertion ergänzt | Ursprünglicher Testfehler war kein Anmeldefehler; nun 100 Checks erfolgreich |

Kein P0-Problem wurde in diesem Prüfumfang bestätigt. Das ist kein Nachweis der Abwesenheit von Sicherheitslücken.

## Sicherheitsprüfung

Bezugsrahmen: [OWASP ASVS 5.0](https://owasp.org/projects/asvs), insbesondere Authentifizierung, Autorisierung, Eingabevalidierung, Dateiverarbeitung und Fehlerbehandlung; [Dateiverarbeitung](https://github.com/OWASP/ASVS/blob/master/5.0/en/0x14-V5-File-Handling.md). Es wurde keine vollständige ASVS-Anforderungsliste zertifiziert.

- Admin-API und Vorschau prüfen serverseitig den einmalig gebundenen Owner. Fremde Nutzer werden abgewiesen; Bootstrap konkurrierender Nutzer durch Insert-or-ignore und erneute Prüfung abgesichert.
- Same-Origin-Prüfung für Schreibzugriffe, keine pauschale öffentliche Schreib-CORS-Freigabe. Vorbereitete SQL-Bindings statt interpolierter Inhalte.
- Zod kontrolliert IDs, Status, Bildquellen, eindeutige Slugs, redaktionelle Kennzeichen und Veröffentlichungsanforderungen. Darstellung nutzt Escaping/Textknoten; Script-Ende in eingebetteten Daten wird maskiert. XSS-Testpayload in Integration erfolgreich abgefangen; keine vollständige Analyse jedes möglichen DOM-Sinks.
- R2-Schlüssel generiert; SVG/HTML-Uploads abgewiesen, private Bilder nur Owner-zugänglich. `nosniff` und restriktive CSP auf Bildantworten. Admin 10 MB; Verkaufsfotos maximal sechs, je 4 MB, insgesamt 10 MB.
- Anfragen: serverseitige Produktauflösung, Honeypot, D1-Ratecounter, Provider-Idempotency-Key, 30-Sekunden-Timeout. Erfolg nur nach Providerantwort mit ID. Das bestätigt Providerannahme, nicht Posteingang oder Zustellung.
- Eigene Login-Passwortspeicherung existiert nicht. Login-Ratebegrenzung, Sessionablauf und Cookiehärtung sind Hostingverantwortung und wurden hier nicht extern geprüft.
- Begrenzter Signaturscan getrackter Textdateien fand keine typischen privaten Schlüssel oder bekannten Tokenmuster. Kein vollständiger Secret-/Git-History-Scan und kein Nachweis, dass jede beliebige Geheimnisform ausgeschlossen ist. Keine Geheimnisse ausgegeben.
- Kein vollständiger CSP für öffentliche HTML-Seiten; wegen Inline-Stilen/Skripten keine ungetestete globale CSP hinzugefügt. Öffentliche Einbettung/Frame-Policies müssen mit Sites-Vorschau kompatibel abgestimmt werden.

## Datenbank und Administration

D1 hat drei migrationsverwaltete Tabellen: `cms_owner`, `cms_content`, `cms_media`. Content ist absichtlich ein JSON-Snapshot mit Entwurf und Live-Version in einer Zeile. Für aktuell maximal 200 Einträge pro Gruppe angemessen; relationales Redesign nicht nötig. API prüft Eindeutigkeit und Bildreferenzen, DB besitzt keine einzelnen Produkt-/Artikel-Fremdschlüssel. Verweise auf entfernte redaktionelle Einträge müssen in der Darstellung fehlertolerant bleiben.

Revision wird atomar in der UPDATE-Bedingung geprüft; veraltetes Speichern liefert 409. Ein einzelner Publish schreibt Entwurf und Live gemeinsam. Bild-Upload rollt R2-Datei bei fehlgeschlagenem Metadatenschreiben zurück. Keine Medienlösch-API vorhanden: „Entfernen“ löst Bild aus Eintrag, löscht die Datei nicht physisch. Das schützt Wiederverwendung, erfordert langfristig eine kontrollierte Speicherbereinigung.

CRUD/Publish/Versionskonflikte wurden mit isolierter D1/R2 geprüft. Browserseitige Dirty-Warnung und deaktivierte Felder während Speicherung im Code vorhanden. Kein Benutzer-/Rollenmanagement außer einem Owner; keine Anfrage-Inbox in D1, Anfragen gehen an den Maildienst. Keine Änderungen an produktiven Daten vorgenommen.

## Fachliche Funktionen, Sprache und Zugänglichkeit

Automatisierte Modulprüfungen decken Preisformatierung, Marken-/Modellvorschläge, chronologische Reihenfolgen, Filter, Journalbeziehungen, Artikelbausteine, Sprach-URL-Erhalt und Anfragekontext ab. Originalfoto-Authentizität kann aus Quellcode nicht verifiziert werden. Demohinweise bleiben erhalten; keine Produktdaten erfunden.

Galerie/Lightbox, native Buttons, Dialoge, inaktive Flip-Seiten mit inert, Tastaturhandler und Reduced-Motion-Regeln wurden im Code geprüft. Karussells bereinigen RAF/Observer/Listener. Die neueste Desktop-Detailansicht zeigt alle Bilder links und die rechte Textspalte sticky; mobil eigene Galerie. Kein visueller oder Screenreader-Nachweis. Insbesondere Fokus im Filterdialog, lange Texte, Zoom, mobile Scrollgesten und Sticky-Endposition müssen im Browser getestet werden.

## Performance und SEO

Buildausgabe ungefähr 1,1 MB Client-Verzeichnis und 1,3 MB Server-Verzeichnis (Dateisystemgrößen, keine übertragenen/gzip Requestgrößen). Keine LCP-/INP-/CLS- oder Lighthouse-Zahlen verfügbar. Externe Unsplash-Demobilder und Google Fonts erzeugen zusätzliche Abhängigkeiten. Medien liefern Originaldateien bis 10 MB, ohne responsive Derivate. Lazy Loading und feste Bildflächen sind vorhanden; Doppelgalerie auf Detailseite kann trotz CSS-Ausblendung zusätzliche Bildanforderungen auslösen.

Artikel besitzen serverseitige Metadaten/Schema und sichere Links. Produkt-/Listenrendering per JS ist eine eigenständige SEO-Altlast. Suchmaschinenbots und echte No-JS-Nutzung wurden nicht getestet. Alte technische Host-/Repository-Namen bleiben absichtlich erhalten, damit Links und Infrastruktur nicht brechen.

## Prüfprotokoll

| Prüfung | Ergebnis |
| --- | --- |
| `node --test tests/*.test.mjs` | 67 bestanden |
| `node node_modules/typescript/bin/tsc --noEmit` | bestanden |
| Sites-Produktionsbuild | bestanden |
| `node tests/cms.integration.mjs` | 100 Checks bestanden, isolierte lokale D1/R2 |
| ESLint Gesamtprojekt | 2 Fehler, 13 Warnungen; keine pauschale Unterdrückung |
| Quellsuche alte Marke | aktive App-/lib-/public-Dateien korrigiert; nicht historische Dokumente/URLs |
| Begrenzter Secret-Musterscan | keine Treffer; Grenzen siehe oben |
| Browser/Desktop/Tablet/Touch | nicht durchgeführt: `sites-preview` meldet fehlenden Preview-Relay |
| Reale E-Mail-Zustellung / produktive Auth-Grenze | nicht durchgeführt |
| Produktionsbackup und Wiederherstellung | nicht durchgeführt |
| Aktuelle CVE-Prüfung aller Lockfile-Abhängigkeiten | nicht durchgeführt; keine unbegründeten Versionsupdates |

## Empfohlene Reihenfolge

1. Vor öffentlichem Start Mailkonfiguration, realen Empfang, Absenderdomain und Datenschutztexte prüfen; keine Erfolgsgarantie aus Mocktests ableiten.
2. Header-Vertrauensgrenze und Owner-Zugang beim Hosting verifizieren; D1/R2-Backup und Restore in Testumgebung nachweisen.
3. Übersetzungspayload auf unveröffentlichte Texte prüfen, offene Lintpunkte und Bildvalidierung bearbeiten.
4. Desktop-/Mobil-/Tastatur-/Screenreaderprüfung einschließlich der zuletzt geänderten Detailgalerie nachholen.
5. Danach SEO-Serverrendering, responsive Bildvarianten, Cache-Strategie und schlankere Styles gezielt verbessern.
