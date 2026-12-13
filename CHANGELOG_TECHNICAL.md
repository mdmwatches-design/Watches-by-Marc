# Maison de Marc – Technische Änderungen

8. November 2026. Nur lokale Änderungen im bestehenden Projekt. Nicht deployed; keine produktive Datenbankmigration.

| Datei | Tatsächliche Änderung | Begründung |
| --- | --- | --- |
| `app/admin/page.tsx` | Login-Marke Maison de Marc; gezielte Lint-Ausnahme für native Dokumentlinks mit Kommentar | Öffentliche Seiten sind HTML-Route-Handler; Wechsel soll vollständige Dokumentnavigation bleiben |
| `app/admin/ui.tsx` | Sidebar-Marke und JSON-Exportdateiname aktualisiert | Einheitliches sichtbares Branding |
| `app/layout.tsx` | Admin-Titel korrigiert; noindex/nofollow | Marke und Suchmaschinenhygiene |
| `app/site-template.ts` | Basistitel, Beschreibung, alte Logo-/Fußzeilenmarke ersetzt | Auch HTML vor JS-Ausführung trägt aktuelle Marke |
| `lib/cms/seed.ts` | Neue Installationen verwenden Maison de Marc | Bestehende Daten unverändert |
| `app/admin/site-text-editor.tsx` | Kabinettgruppe wieder erreichbar; drei any-Annotationen durch konkreten Gruppentyp ersetzt | Fehlende Bearbeitungsmöglichkeit und Typisierung korrigiert |
| `lib/cms/request-body.ts` | Neuer begrenzter UTF-8-Streamreader mit Abbruch und Freigabe | Größenlimit vor vollständiger Allokation |
| `app/api/admin/content/route.ts` | Streamreader, 413 für Übergröße; 400 für JSON ohne Objektstruktur | Kontrollierte Fehler statt unbeschränktem Einlesen/500 |
| `app/site-response.ts` | X-Robots-Tag für sämtliche erfolgreichen Entwurfseiten | Entwürfe einheitlich nicht indexierbar |
| `tests/request-body.test.mjs` | Vier Regressionstests | Bytegrenze, UTF-8, deklarierte Länge, Chunk-Abbruch |
| `tests/cms.integration.mjs` | Marken-/noindex-/Null-/Übergrößentests; veraltete Admin-Assertion aktualisiert | Tatsächlichen aktuellen Admin-Zustand prüfen |
| `TECHNICAL_AUDIT.md`, `DEPLOYMENT_READINESS.md`, diese Datei | Architektur, Befunde, Freigabegrenzen | Wartbare Übergabe |

## Verifikation

67 Modul-/Regressionstests, 100 isolierte Integrationschecks, TypeScript und Produktionsbuild bestanden. ESLint: 2 verbleibende React-Regelbefunde in `app/admin/ui.tsx`, 13 Warnungen. Kein erfolgreicher Browsercheck: Preview-Relay fehlt. Reale E-Mail-Zustellung nicht getestet. Detaillierte Zuordnung und Restrisiken im Auditbericht.

Nicht verändert: Datenbankschema, produktive Inhalte/Medien, Hosting, DNS, Zugangsdaten, Seitenstruktur, Markenfarben, vorhandene Galerie-/Filterfunktionen, Anfragekonzept. Alte Infrastruktur-URLs und historische technische Dokumente wurden nicht global umbenannt. Größere Architekturänderungen wurden nur dokumentiert.
