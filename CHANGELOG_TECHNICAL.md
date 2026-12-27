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

## 26. Dezember 2026 · Kompakte mobile Kartenansicht

Nur das Galerie-Raster bis 640 px: 14 px Rand, 10 px Lücke, bei 390 px zwei Karten à 176 px; 6:5 Bildformat, 7 px Radius, 19 px Modellschrift und sichtbare Referenz. Die Bildnavigation ist 30 px hoch, mit 4 px Punkten, filigranen Pfeilen, Buchsymbol und 44 px hohen Bedienflächen. Die numerische Anzeige bleibt für Screenreader verfügbar. Wischen, gespeicherte Uhren, Story-Inhalte und Desktop-/Listenansicht bleiben unverändert. Geöffnete Geschichten nutzen mobil die volle Rasterbreite; bei sehr schmalen Breiten oder Schriftzoom einspaltig. GitHub-Abgleich auf Wunsch zurückgestellt.

## 26. Dezember 2026 · Mobile Karten: quadratische Bilder und klare Information

Das bestehende Zweispaltenraster erhält quadratische Fotos. Nur mobil in der Galerie werden Zustands- und Modellporträt-Hinweise in den Metadaten ausgeblendet. Marke, Modell (19 px), Größe | Referenz und vorhandener Angebotspreis stehen in getrennten, umbrechenden Rasterzeilen. Markierung und redaktionelle Aktionen behalten eigene Flächen; ein zweites Symbol erhält bei Bedarf eine separate Kopfzeile. Keine Preise für nicht angebotene Modellporträts erfinden. Andere Ansichten, CMS-Daten und Galeriebedienung bleiben erhalten.

## 26. Dezember 2026 · Zentrierte mobile Galeriepunkte

Die Navigation verwendet symmetrische Rasterspalten auf beiden Seiten der 4-px-Punkte, auch wenn ein Geschichtssymbol eingeblendet wird. Pfeile und Buch bleiben 44 px hoch. Der mittlere Bereich ist unabhängig von der Anzahl der Punkte zentriert; die Punkte können bei schmalen Karten enger zusammenrücken. Sonstige Gestaltung unverändert.

## 26. Dezember 2026 · Mehrzeilige mobile Kartentexte

Metadaten im mobilen Galerie-Raster verwenden nun normalen Blockfluss statt mehrerer Grid-Zeilen. Lediglich Marke und Aktionen stehen in einem umbrechenden Flex-Kopf. Modellnamen bleiben bei 19 px, wachsen mit 1,35-facher Zeilenhöhe beliebig nach unten; technische Daten und Preis folgen mit eigenem Abstand. Safari-Textskalierung wird auf 100 % für die Kartenmetadaten festgelegt (Browserzoom und Schriftgrößeneinstellungen bleiben nutzbar). Die interne mobile Prüfung misst vertikale Feldüberlappung, Textüberlauf sowie die Zentrierung der Punkte. Desktop und Liste behalten ihr Original-Grid; die Navigation und Bilder bleiben unverändert.

### Einheitliche Angebote
- Gemeinsame Preis-, Verfügbarkeits- und Produktdarstellung für alle Uhren; der Preis ist im CMS für jeden Eintrag editierbar, auch bei „Preis auf Anfrage“.
- Preis und Anfrage stehen auf Detailseiten vor Geschichte und technischen Angaben. Automatische Beispiel-/Modellporträt-Hinweise entfallen in der Besucheransicht.
- Historische Bildquellen bleiben intern abrufbar. Bestehende unbestätigte Modellporträts werden nicht automatisch als eigener verfügbarer Bestand eingestuft. Neue Einträge sind standardmäßig eigene Angebote.

### Premium-Typografie der Produktkarten
- Bestehende Serif-/Sans-Schriften und Farbrollen bleiben erhalten; Desktop: Marke 13, Status 11, Modell 24–26, Spezifikationen 13, Preis 22–23 CSS-Pixel bei Standardschrift.
- Flexbox im Karteninhalt verankert den Preis unten mit 16 px Mindestabstand (mobil kompakter); geschlossene Galeriekarten nutzen gleich hohe Rasterzeilen. Lange Modelle und Referenzen brechen ohne Überlappung um.
- Galerie, Bildformat, Geschichte, Merkliste und Produktdetail bleiben unverändert. Die mobile Zweispaltenansicht behält ihre reduzierte Statusdarstellung.

## 26. Dezember 2026 · Contemporary Quiet Luxury

Galerie: rahmenlose 4:5-Fotos, maximal drei Spalten am Desktop, zwei Spalten mobil mit 8 px Abstand und 12 px Textinset. Marke und Preis am Desktop auf gemeinsamer Grundlinie, Modell in Libre Caslon Display, technische Daten in DM Sans. Mobil: Marke, Modell, Referenz, vorhandenes Baujahr und Durchmesser, Preis unten mit 18 px Mindestabstand; Preise pro Zeile ausgerichtet. Merklisten-, Story- und Galerietasten als Bild-Overlays, Desktop bei Hover/Fokus, Touch jederzeit sichtbar. Listenansicht, Produktdetails, Filter, vorhandene CMS-Daten, Farbtokens und Geschäftslogik bleiben erhalten. Bei extrem schmalem Raster oder Schriftvergrößerung eine Spalte.

## 26. Dezember 2026 · Dezente Galerie-Bedienelemente

Galerie: warme kreisförmige 36-px-Aktionen mit 44-px-Touchflächen, 17-px-Icons und 12 px sichtbarem Randabstand. Pfeile auf Touch und Mobil nicht sichtbar, auf Desktop mit Maus oder Tastaturfokus per 180-ms-Überblendung. Transparente, zentrierte 12-px-Linien unmittelbar unter dem Bild (1 px inaktiv, 2 px aktiv; 24-px-Bedienfläche). Modelllinks nur bei Desktop-Hover unterstrichen, Tastaturfokus sichtbar. Wischlogik, 4:5-Fotos, Typografie, Raster, Inhalte und alle Detailfunktionen unverändert.

## 26. Dezember 2026 · Editorial Portrait und Vollbild

Produktdetail: 4:5-Rahmen mit gespeichertem Detail-Ausschnitt, großzügige responsive Maximalbreite, randlose Bilder, klickbare 4:5-Vorschaubilder und reduzierte helle Pfeile. Die CMS-Detailausschnitt-Vorschau folgt 4:5. Vollbild: Tiefschwarz, vollständiges Original ohne Beschnitt, sichere Randabstände, separate Thumbnail-Leiste und dezente Zoom-/Schließen-Symbole. Zoom, Panning, Wischen, Tastatur, Fotoindex, Anfrage und Produktdaten unverändert.

Sichtprüfung: Querformatige Originale werden standardmäßig unbeschnitten in der 4:5-Fläche gezeigt; optionaler expliziter Detailausschnitt bleibt im CMS wählbar. Galerie und Vollbild halten auch beim Zoom die gleiche Geometrie, Statusansagen sind nur für assistive Technik sichtbar, die Zoom-Scrollleisten sind dunkel und Vorschaubildwechsel in großen Galerien direkt.

## 26. Dezember 2026 · Randfüllende Produktdetailfotos

Produktdetailgalerie und CMS-Vorschau zeigen jedes Foto proportional randfüllend im 4:5-Rahmen. Bestehende Fokusposition bleibt erhalten; gespeicherte Contain-Vorgaben erzeugen keine freien Ränder mehr. Die Vollbildansicht zeigt weiterhin das vollständige Original. Layout, Daten und Medien werden nicht geändert.

## 26. Dezember 2026 · Editorial Tablet Spread

Produktdetailseiten erhalten zwischen 720 und 1199 CSS-Pixeln bei mindestens 600 px Höhe eine zweispaltige Komposition mit 4:5-Foto links und Produktinformationen rechts. Ruhigere Typografie und Abstände, kompakte Vorschaubilder mit 44 px Bedienfläche, höhenbegrenzte, sticky Galerie. Kurze Smartphone-Querformate, schmale Smartphone-Ansichten, große Desktop-Ansichten und Originalbild im Vollbild bleiben unverändert. Die interne Prüfung umfasst zusätzliche typische Tablet-Abmessungen.

Tablet-Nachprüfung: feste 40/60-Spalten für technische Bezeichnungen und Werte verhindern durch lange Werte zusammengeschobene Bezeichnungen.

## 26. Dezember 2026 · Editorial Tablet Contact Sheet

Tablet-Detailseiten zeigen das aktuelle Leitfoto und die übrigen Aufnahmen in einem zweispaltigen 4:5-Raster mit 8 px Abstand. Keine doppelte Anzeige des Leitfotos, ungerade letzte Aufnahme zentriert. Die weiteren Fotos öffnen direkt die Originalansicht; die Auswahl des Leitfotos bleibt beim Schließen erhalten. Der Hauptslider und die Smartphone-/Desktop-Leiste bleiben bestehen. Große Touch-Tablets bis 1439 px erhalten ebenfalls das Raster.

## 26. Dezember 2026 · Editorial Phone Contact Sheet

Smartphone-Detailseite: 4:5-Leitfoto mit wischbarer Bildfolge und 44-px-Bedienflächen für dezente Linien; kompakter Abstand zu Marke, Modell, Preis und Anfrage. Danach das gleiche 2-spaltige 4:5-Detailraster wie auf Tablets, ohne Wiederholung des Leitbildes. Bestehende Navigation, Originalansicht, Fokus, Produktdaten sowie Tablet-/Desktop-Layout bleiben erhalten.

## Version 155 · Klassische Smartphone-Galerie

Die kompakte 4:5-Vorschaubildreihe liegt direkt unter dem Hauptbild (5 px Abstand, mindestens 44 px große Bedienelemente, dezente aktive Unterstreichung). Alle Fotos bleiben in ihrer Reihenfolge und der Bildzähler ist nur assistiv sichtbar. Auswahl wechselt das Hauptbild, welches weiterhin die Originalansicht öffnet. Tablet-Raster und Desktop unverändert; die nach dem Angebot platzierte mobile Sondergalerie entfällt.

## Version 156 · Desktop-Galerie und Hover

PC-Detailseiten zeigen das 4:5-Leitfoto und die übrigen Originalaufnahmen als rahmenloses zweispaltiges Raster (8 px Abstand) links neben den Produktinformationen. Der aktuelle Bildindex wird nicht dupliziert. Die Pfeile überlagern jede Aufnahme unabhängig vom Scrollindex; Mausklick-Fokus hält sie nicht sichtbar, Tastaturfokus bleibt erkennbar. Smartphone-Reihe, Fotos, Daten und CMS unverändert.

## Version 157 · Linksbündiger Galerieabschluss

Bei gerader Gesamtanzahl der Produktfotos bleibt das letzte einzelne Detailfoto unter dem Leitbild auf PC und Tablet linksbündig in der ersten Rasterspalte. Die zweite Spalte bleibt frei. 4:5, 8 px Abstand, Reihenfolge, Fotoausschnitte, Smartphone-Reihe und Interaktionen bleiben unverändert.

## Version 158 · Hover-Pfeile in der Boutique

In der Kartenansicht erscheinen die Bildpfeile nur bei Maus-Hover der jeweiligen Karte oder sichtbarem Tastaturfokus. Ein Mausklick auf einen Pfeil oder ein anderes Bedienelement hält sie nach Verlassen der Karte nicht sichtbar. 180-ms-Überblendung, Touch-/Swipe-Verhalten, Linienpagination, Listenansicht, Produktseiten und CMS unverändert.
