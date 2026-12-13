# Watches by Marc — Ivory Noir × Editorial Accent

Status: Entwurf im bestehenden Projekt. Nicht veröffentlicht. Die aktuelle Live-Version bleibt unverändert.

## Gestaltung

- Bestehende Midnight-Ink-Heroinszenierung mit einem Light-Copper-Akzent im Titel; Bilder und Texte bleiben erhalten.
- Boutique und Editorial-Folio bleiben unverändert dunkel. Kein Hervorheben von Marken, Referenzen oder Produktnamen.
- About: heller Einstieg, ruhige Kapitel mit Überschrift links und begrenzter Lesespalte rechts; auf kleineren Geräten gestapelt. FAQ bleibt ein natives Plus-Accordion.
- Journal: helle Übersicht mit einem dunklen Feature für den neuesten Artikel. Das Feature bleibt an dieselbe Artikel-ID gebunden, auch bei der Suche. Alle weiteren Artikel und Lesestrecken bleiben hell.
- Anfragebereich: ruhige helle Flächen, vorhandene Formularlogik unverändert.
- Gemeinsamer Midnight-Ink-Footer mit Light-Copper-Schriftzug, gut sichtbaren Fokuszuständen und unveränderten Links.

## Pflege der Akzentwörter

`public/editorial-accent.mjs` enthält `HEADING_ACCENTS`, die zentrale redaktionelle Konfiguration für jede geeignete Überschrift. DE- und EN-Ausdrücke stehen nebeneinander. Ein leeres Array schaltet den Akzent aus. Höchstens eine passende Wortgruppe wird hervorgehoben. Unpassende Ausdrücke führen nicht zu einer Umschreibung des Textes. HTML wird escaped. Produktnamen werden nicht verarbeitet.

Die Konfiguration ist im Quellcode editierbar. Es wurden gemäß Bestandsschutz keine neuen CMS-Eingabefelder und keine Datenbankänderungen eingeführt.

## Komponenten

- `public/heritage-tokens.css`: zentrale Kupfertöne, Lesebreite und Abschnittsabstand.
- `public/ivory-noir.css`: ausschließlich öffentliche Seitenkomposition, responsive Kapitel und Journal-Feature.
- `public/editorial-accent.mjs`: wiederverwendbare, sichere Akzentwort-Darstellung.
- Hero-, About- und Journal-Renderer sowie `site-content.js`: gezielte Verwendung der Akzentdarstellung.
- `app/site-response.ts`: Einbindung des öffentlichen Themes; Übersetzung vor der Akzentaufteilung.

Keine neuen Abhängigkeiten. Keine Änderungen an Hosting, DNS, Preisen, Beständen, Medien, Formular-APIs oder Verwaltungsoberfläche.

## Prüfung

- 100 automatisierte Tests erfolgreich, einschließlich DE/EN-Akzenten, Texttreue, HTML-Escaping und Kontrasten.
- 112 isolierte CMS-/API-Integrationsprüfungen erfolgreich.
- TypeScript-Prüfung, Produktionsbuild und JavaScript-Syntaxprüfungen erfolgreich.
- Oxide Copper auf Gallery White erfüllt 4,5:1; auf Mineral Mist wird für Akzente der vorhandene dunklere Kupferton verwendet. Light Copper auf Midnight Ink erfüllt ebenfalls 4,5:1.
- Kein Live-Datenbankzugriff oder Anfrageversand für Tests.

## Offene visuelle Abnahme

Die interne Vorschau meldet bei Start und Status: `preview relay unavailable: No such file or directory (os error 2)`.
Daher konnten keine Browser-Screenshots oder visuellen UI-/Touch-/Zoom-Prüfungen erstellt werden.

Vor Veröffentlichung sind die Breiten 320, 375, 390, 768, 820, 1024, 1440, 1920 und 2560 px visuell zu prüfen, außerdem iPad Hoch-/Querformat, 200 % Zoom, Tastaturfokus, Such-/Filterbedienung, Galerie und Folio. Die vorhandenen Breakpoints wurden im Quellcode geprüft; dies ersetzt keine Browserprüfung.

Eine ausdrückliche Freigabe zur Veröffentlichung steht aus.
