# Produktpräsentation und Anfragen

## Umsetzung

- Produktseiten zeigen Referenz und vorhandene Kerndaten im Kopfbereich. Preis und Status bleiben aus derselben Datenquelle wie die Boutique. Auf Smartphones folgen auf die Bilder Titel, Preis, Anfrage, Details und Redaktion.
- „Anfrage zu dieser Uhr“ / „Enquire about this watch“ führt ausschließlich zu `/anfragen?type=buy&watch=<id>`. Reservierte Uhren behalten ihren Status; verkaufte Produkte erhalten keinen aktiven Kaufanfrage-CTA. Beispielprodukte bleiben ausdrücklich als Beispiel markiert, auch im Formular und in der Benachrichtigung.
- `public/inquiry-context.mjs` löst Produkt-IDs aus der vorhandenen öffentlichen Produktliste auf. Unveröffentlichte und entfernte IDs werden nicht als gültiger Produktkontext akzeptiert.
- `public/inquiries-template.mjs` zeigt die ausgewählte Uhr, Referenz, Preis und Status. Ein allgemeiner Aufruf und `?type=sell` bleiben möglich. Besucher können ihre Beschreibung ergänzen, ohne die interne Zuordnung zu überschreiben.
- `lib/inquiries/model.ts` und `app/api/inquiries/route.ts` führen die Produkt-ID bis zur Benachrichtigung. Das Backend ergänzt Produktinformationen aus dem aktuellen veröffentlichten Bestand. Abweichende Formularangaben werden als Besuchereingaben bezeichnet. Gelöschte Produkte werden bei vorhandenem Anliegen als allgemeine Anfrage behandelt.
- `public/inquiries.mjs` erhält Eingaben bei Fehlern, stellt Feldfehler dar, priorisiert den Fokus auf das fehlerhafte Feld und blockiert wiederholtes Absenden während des Versands. Derselbe unveränderte Versandversuch behält seinen Idempotenzschlüssel.
- `public/inquiry-draft.mjs` speichert Eingaben maximal zur Wiederaufnahme innerhalb von 30 Minuten im selben Browser-Tab. Sprachwechsel und Reload verwenden denselben Schlüssel; unterschiedliche Produkte und Vorschauen sind getrennt. Keine Fotos, Einwilligungen oder versteckten Produkt-IDs im Entwurf. Fotos müssen nach Reload erneut ausgewählt werden. Ein Löschen-Button ist vorhanden.
- Kauf- und Verkaufsangaben werden getrennt zwischengespeichert. Kontaktdaten bleiben beim Wechsel erhalten. Die Kauf-Produkt-ID wird bei einem Verkaufsangebot nicht mitgesendet.
- Prozesshinweis, Datenverarbeitungshinweis und optionaler Datenschutz-Link können unter „Anfragen · Formulare & E-Mail“ in der Verwaltung gepflegt werden. Es bestand keine eigenständige Datenschutzseite im Projekt. Das optionale Linkfeld erzeugt nur bei hinterlegter Adresse einen Link. Die Checkbox dient weiterhin der Bearbeitung der konkreten Anfrage, nicht einer Marketing-Anmeldung. Die Texte sind keine abschließende rechtliche Prüfung.

## Versand und offene Konfiguration

Der bestehende Resend-Versand wird weiterverwendet. Ein Erfolg erscheint ausschließlich bei bestätigter Provider-Antwort mit Versand-ID. Same-Origin-Prüfung, serverseitige Validierung, Honeypot, D1-Ratenbegrenzung, Größenlimits und Bildformat-Prüfung bleiben erhalten.

**Zum Prüfzeitpunkt fehlen in der Produktionskonfiguration `RESEND_API_KEY` und `INQUIRY_FROM_EMAIL`.** Zusätzlich muss die Empfangsadresse in der Seitenverwaltung hinterlegt sein. Keine Schlüssel oder Absender wurden erfunden. Solange die Konfiguration fehlt, meldet die Website den Versand als nicht verfügbar. Ein realer E-Mail-Eingang wurde nicht getestet und wird nicht behauptet.

## Geänderte Bereiche

Produktkomponente und -Styles: `public/boutique.mjs`, `public/watch-detail.css`.
Formular und Kontext: `public/inquiries-template.mjs`, `public/inquiries.mjs`, `public/inquiries.css`, `public/inquiry-context.mjs`, `public/inquiry-draft.mjs`, `app/site-response.ts`.
Backend und Inhalte: `lib/inquiries/model.ts`, `app/api/inquiries/route.ts`, `public/site-copy.mjs`, `public/i18n/core.mjs`, `public/i18n/en-dictionary.mjs`.

## Verifizierung

Automatisierte Prüfungen decken gültige Kauf-/Verkaufsanfragen, Pflichtfelder, ungültige E-Mail, fehlende Konfiguration, Providerfehler, Rate Limit, Anhänge, manipulierte Besucherangaben, gelöschte/unveröffentlichte Produkte, erhaltene Produkt-IDs und ablaufende Entwürfe ab. API-Versandantworten sind dabei simuliert; es werden keine echten Testnachrichten verschickt.

Die Browser-Vorschau war zuletzt nicht erreichbar. Visuelle Prüfung, reale Touch-Gesten und ein vollständiger Versandtest nach Konfiguration bleiben offen. Die bestehende Galerie samt Zoom, Keyboard- und Touch-Unterstützung bleibt erhalten; Originalbilder wurden nicht verändert und keine fiktiven Ansichten ergänzt.
