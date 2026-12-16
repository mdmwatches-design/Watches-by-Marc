# Watches by Marc · Galerie zur Abnahme

**Entwicklungsstand vom 16. Dezember 2026.** Ausgangspunkt ist GitHub `main` bei `7009b46d7718e1552e2cac91f5dd3ef7accd33eb` (Version 109). Änderungen liegen auf `design/premium-gallery-v109`. Es gibt keine Freigabe zur Veröffentlichung.

## Ausgangslage

Die private Website ist bereits bei Version 115. Der GitHub-Stand verwendet noch fünf Einträge mit insgesamt 14 Fotos aus der mitgelieferten Sicherung. Drei Einträge verwenden Symbolbilder. Die neueren Modellporträts und die zugehörigen Bildrechte sind von diesem Entwurf getrennt. Vor einem späteren Umstieg müssen beide Entwicklungsstände miteinander abgeglichen werden. Ein direktes Ersetzen der privaten Website mit diesem Branch würde neuere Teile auslassen.

Die produktive Kartenfunktion in diesem GitHub-Stand ist `createWatchCard`. `mountCatalog` verwaltet Suche, mobile Filter und Reihenfolge. Die Galerie verwendet native Scrollflächen. Vor der Änderung war nur der Modellname mit dem Produkt verknüpft. Der Stern war bereits für redaktionelle Empfehlungen belegt. Ein Dokumentationsentwurf aus früheren Versionen und die vorhandene Prüfansicht sind keine Grundlage für die Wahl der produktiven Komponente.

Die CSS-Kaskade in `app/site-response.ts` bleibt erhalten. Nach den gemeinsamen Farbrollen, dem Inline-Stil und den Basisdateien folgen unter anderem `catalog-responsive.css`, `watch-detail.css`, `midnight-theme.css`, `editorial-frame.css` und `editorial-folio.css`. Danach folgen `responsive-shell.css`, `journal-mosaic.css`, auf der Startseite `cinematic-hero.css`, dann `ivory-noir.css` und `about-tapisserie.css`. Maßgeblich für den Seitenrand ist die spätere Regel aus der Seitenhülle. Die Berechnung verwendet die Breite des tatsächlichen Rasters.

## Gestaltung und Vergleich

Der Entwurf räumt der Aufnahme die gesamte quadratische Fläche ein. Die Kategorie steht bei der Marke. Eine schmale Leiste unter dem Bild enthält die Bildwahl oder die Geschichte. Bei mehreren Aufnahmen und wenig Platz bleibt das Buchsymbol mit zugänglicher Beschriftung. Die Merkliste verwendet ein Lesezeichen. Der Stern bleibt eine Empfehlung. Eine feine silbergraue Kontur trennt Porzellanweiß von Mineralgrau, besonders bei hellen Aufnahmen. Auf Schatten und neue globale Farben wurde verzichtet. Das Modell steht in Libre Caslon Display, die übrigen Angaben in DM Sans.

| Fenster | Spalten | Rechnerische Bildbreite | Entscheidung |
| --- | ---: | ---: | --- |
| 320 | 1 | 278 px | Zwei Bilder hätten bei 20 px Abstand je 128 px. |
| 390 | 1 | 348 px | Zwei Bilder hätten je 163 px. Die Liste bietet den kompakteren Vergleich. |
| 430 | 1 | 388 px | Eine große Aufnahme lässt Details und Schrift mehr Platz. |
| 620 | 1 | 568 px | Die nutzbare Breite liegt noch unter 600 px. |
| 768 | 2 | 341 px | Zwei Modelle im Hochformat vergleichen. |
| 1024 | 3 | 296 px | Im Querformat passen drei Karten mit 24 px Abstand. |
| 1200 | 3 | 350 px | Der Modellname erhält ein eigenes Textfeld. |
| 1440 | 3 | 424 px | Das frühere Vierspaltenraster bot rund 308 px. |
| 1920 und breiter | 4 | 397 px | Eine vierte Karte erhöht die Vergleichbarkeit. Die Galerie bleibt auf 1680 px begrenzt. |

Die Werte sind Rechenbeispiele bei 16 px Grundschrift ohne Scrollbalken. Abgezogen wurden der Seitenrand, die Zwischenräume und 2 px Kartenrand. Die Galerie wechselt bei 600, 936 und 1560 px nutzbarer Breite. Die Abstände betragen 20, 20, 24 und 28 px. Bei vergrößerter Grundschrift steigen die Schwellen proportional. Die Liste ist bis zu 1080 px breit. Sehr schmale Textspalten führen auch dort zu einer gestapelten Darstellung. Das äußere Raster gleicht die Kartenhöhe je Reihe an. Innerhalb der Karte liegen Foto, Bildwahl und Text untereinander. Der quadratische Bildbereich reserviert seine Höhe schon vor dem Laden des Fotos. Mehrzeilige Namen erhalten den nötigen Platz. Bei unterschiedlicher Textlänge können Referenzzeilen unterschiedlich hoch stehen.

## Bedienung und betroffene Dateien

| Dateien | Aufgabe |
| --- | --- |
| `public/catalog-ui.mjs`, `public/catalog-view.mjs` | Bestehende Filter, Sortierung und Seitenwechsel mit Ansichtsumschalter und Merkliste verbinden. Aktive Schalter verwenden aria-pressed. |
| `public/folio-layout.mjs`, `public/catalog-responsive.css`, `public/editorial-folio.css` | Raster, Schriftvergrößerung, Filter, Listenzeile, Bildwahl und aufgeklappte Geschichte. Das separate Neuheitenband behält seine eigenen Schwellen. |
| `public/boutique.mjs`, `public/gallery-position.mjs`, `public/watch-detail.css` | Echte Bildlinks, Touch- und Tastaturbedienung, Rückkehr aus dem Bilddialog. Die Detailgalerie behält 4:3 und die große Bildansicht das Originalformat. |
| `public/card-images.mjs`, `public/editorial-badges.mjs`, `public/i18n/en-dictionary.mjs` | Responsive Bildgrößen, Ersatz für reine Kameradateinamen und englische Bedienelemente. Individuelle Beschreibungen und Fokuswerte bleiben bestehen. |
| `tests/premium-gallery.test.mjs`, `tests/catalog-routes.integration.mjs` | Geometrie, Zustandswechsel, Gesten, Sprachmodule, Routen, Medien und Zugriffsgrenzen. |
| `CHANGELOG.md`, `docs/GALERIE-ENTWURF.md` | Entwicklungsstand, Abnahmeplan und offene Punkte. |

Die URL übernimmt zusätzlich `view=list` und `saved=1`. Das Umschalten der Ansicht verwendet die vorhandenen Kartenelemente. Die Auswahl der gespeicherten Uhren liegt als Liste von IDs unter `wbm-collection-saved` im lokalen Browserspeicher. Sie gilt nur pro Browser und Website. Bei blockiertem Speicher gilt sie nur für die aktuelle Seite. Andere Domains übernehmen die Auswahl nicht automatisch. Die normale Zurücknavigation kann den Katalog aus der URL wiederherstellen. Der Link auf der Detailseite nutzt bei gleicher Herkunft den vorherigen Kataloglink, soweit der Browser ihn übermittelt.

Es sind keine neuen Pakete, Zugangsdaten, Datenmigrationen oder Änderungen an der Infrastruktur nötig. Die Filter- und Galeriemodule werden auch von Verweisen aus anderen Seiten genutzt. Die gemeinsame Bildsteuerung wirkt in Detailansicht und Bilddialog. Hero, vier mobile Links, Journal, About, Anfrageformular, Footer und CMS bleiben im Quellcode unverändert. Die Sprachdatei wird global genutzt.

## Prüfprotokoll

| Prüfung | Ergebnis |
| --- | --- |
| `node --test tests/*.test.mjs` | 129 bestanden. Die neue Rasterprüfung umfasst 35 Breiten von 320 bis 3440 px bei 100, 125, 150 und 200 Prozent sowie Werte unmittelbar um die drei Schwellen. |
| `pnpm exec tsc --noEmit` und `pnpm build` | Beide erfolgreich mit den vorhandenen Projektabhängigkeiten. |
| `node tests/cms.integration.mjs` | 140 Prüfungen erfolgreich mit lokalem Testbestand. |
| `node tests/catalog-routes.integration.mjs` | 17 Routen je Sprache, 15 Medien per Prüfsumme, Ressourcen, Bildpositionen, CSS-Reihenfolge, Weiterleitung und Zugriffsschutz bestanden. Die Datenbank und der Bildspeicher sind flüchtige Testinstanzen. |
| Zusätzliche lokale DOM-Simulation | Fünf Karten, Filter, Sortierung, mobile Dialoglogik, Liste, Merkliste, Bildlinks, Geschichten und 14 Detailfotos je Sprache geprüft. 28 Ereignisfolgen für Wischen, Abbruch, Tippen, Bildwechsel und Rückkehr bestanden. Die separate Vorschau ließ sich im simulierten DOM auf Deutsch und Englisch bedienen. |
| Browser und physische Geräte | Offen. Der Cloud-Browser erreichte den lokalen Entwicklungsserver nicht. Ein vom Nutzer eingereichter Screenshot zeigt abgeschnittene Karten in der ersten Vorschau. Für die Korrektur liegt noch keine visuelle Bestätigung vor. Die Vorschau enthält die gebündelten Komponenten des Entwurfs und eine lokale Messfunktion. |
| Barrierefreiheit und Performance | Automatische Farbtests der Tokens bestanden. Offen sind die reale Fokusreihenfolge, Screenreader, Forced Colors, reduzierte Bewegung, hoher Zoom, tatsächliche Touchflächen, Scrollen und messbare Layoutverschiebungen. Es liegen keine Felddaten für LCP, INP oder CLS vor. |

### Visuelle Abnahme vor Freigabe

1. Die lokale Vorschau auf 320, 360, 375, 390, 430, 568, 600, 619, 620, 640, 641, 652–654, 760, 761, 768, 844, 899–901, 1017–1019, 1024, 1200, 1319–1321, 1440, 1695–1697, 1826, 1827, 1920, 2560 und 3440 px prüfen. Die Messfunktion bewertet die aktuelle Ansicht, Sprache und Grundschrift. Alle Größen sind CSS-Pixel. Ein skalierter Vorschaurahmen simuliert keine Hardware.
2. Galerie und Liste mit normaler und doppelter Grundschrift sowie langen Modellnamen in beiden Sprachen kontrollieren. Für die Textprobe ersetzt die Vorschau einen Modellnamen nur lokal. Die Bildpositionen mit den CMS-Einstellungen vergleichen.
3. Auf der vollständigen Website Suche, Filterdialog, Sprachwechsel, Zurücknavigation, Favoriten, Fokus, aufgeklappte Geschichten in jeder Spalte und Kombinationen mit Bildwechseln prüfen. Bei 200 Prozent Text und hohem Browserzoom alle Wege erneut durchlaufen.
4. Safari auf iOS und Chrome auf Android mit echtem Touch prüfen. Nach einem Wischen muss der nächste einzelne Tipp öffnen. Querformat, Dialog, Zoom, Verschieben und Rückkehr zum zuletzt gesehenen Foto kontrollieren.
5. Header, manuelle Hero-Linien, Informationsleiste, Journal, About, Anfrageformular und Footer im vollständigen Build gegen Version 109 prüfen. Keine echten Anfragen senden. Bei ausreichenden Felddaten das 75. Perzentil mit den Zielen LCP ≤ 2,5 s, INP ≤ 200 ms und CLS ≤ 0,1 vergleichen.

Der Entwurf bleibt bis zur visuellen Abnahme und ausdrücklichen Freigabe getrennt. Die historische Gestaltungsspezifikation und alle Exportprüfsummen bleiben erhalten.
