# Maison de Marc – Editorial Frame Cards

8. November 2026.

## Umsetzung

Die bestehende gemeinsame `createWatchCard`-Komponente bedient weiterhin Boutique und Neu-eingetroffen-Galerie. Der bisherige randbündige Bildansatz wurde durch einen eigenen Kartenkopf und eine eingerückte Medienfläche ersetzt. Status und vorhandene redaktionelle Empfehlung stehen im Kopf; die bestehende Popover-Logik bleibt erhalten. Keine neue Produktkopie, keine neuen Empfehlungen, keine Änderungen an Produktdaten oder Datenbank.

`public/heritage-tokens.css` definiert Rahmenabstände (20 px regulär, 10 px kompakt), Zwischenraum (12 px), Radius (3 px) und Medienverhältnis (3:4). `public/editorial-frame.css` enthält die gemeinsame Darstellung. Die Boutique liegt auf Mineral Mist, Karten auf Weiß. Kopf und Medienfläche erhalten keine starken Schatten. Beide Kartenflächen bleiben gleich groß beim manuellen Flip.

Die Informationen wachsen flexibel; die Preiszeile und Aktionen werden nach unten ausgerichtet. Modellnamen reservieren Platz für zwei Zeilen, werden aber nicht abgeschnitten. Lange Namen können weiter wachsen. Einzelbilder besitzen einen leeren, nicht interaktiven Navigationsabstand, damit die Produktinformationen mit Mehrbildkarten auf gleicher Höhe beginnen. Es werden keine leeren Galeriebuttons angezeigt.

## Fotos und Bildverwaltung

- Einheitlicher 3:4-Medienbereich, unveränderte Originaldateien.
- Standard bleibt `contain`; explizit gepflegtes `cover` und Motivposition werden erhalten. Alte Cover-Einstellungen sind nach der Formatänderung visuell zu überprüfen.
- Querformate und quadratische Aufnahmen bleiben vollständig sichtbar. Ihre unvermeidbaren Freiflächen werden nicht durch einen ungeprüften Zuschnitt beseitigt.
- Admin-Hinweis und Kartenvorschau auf 3:4, empfohlener Master 1800 × 2400 Pixel, aktualisiert.
- `public/card-images.mjs` erzeugt responsive Unsplash-Varianten (320–1200 px, automatische Formatwahl, Qualität 85), nur wenn keine feste Höhe einen ungewollten Zuschnitt verursachen könnte. Detailgalerie und Zoom behalten ihre Originalquellen.
- Eigene `/media/`-Uploads werden weiterhin original ausgeliefert. Die aktuelle Infrastruktur besitzt keine konfigurierte Bildtransformation. Dafür werden keine wirkungslosen Größenparameter oder erfundenen Varianten verwendet. Responsive Derivate für eigene Uploads bleiben eine offene Performance-Aufgabe; Masterdateien sind unverändert erhalten.

## Responsive Verhalten

Bestehende Containerlogik unverändert: unter 328 px Inhaltsbreite eine Karte, ab 328 px zwei, ab 900 px drei, ab 1320 px vier. Unter 620 px Inhaltsbreite kompakte Abstände. Startseite bleibt ein horizontaler Slider mit vorhandener Reihenfolge, Pfeilen und Touch-Scrolling; auf schmalen Displays 12 px Rahmenabstand.

Der bisher auf kompakten Boutique-Karten ausgeblendete Flip-Einstieg bleibt ausgeblendet; die Geschichte ist auf der separaten Produktseite erreichbar. Auf den übrigen Karten bleibt die manuelle Flip-Funktion erhalten. Keine Inline-Details wieder eingeführt. Anfrageprozess unverändert.

## Geänderte Komponenten

`public/boutique.mjs`, `public/card-images.mjs`, `public/editorial-frame.css`, `public/heritage-tokens.css`, Stylesheet-Einbindung in `app/site-response.ts`, Fotoanleitung/-vorschau in `app/admin/ui.tsx`; Tests in `tests/card-images.test.mjs` und zusätzliche Browserprüfungen im vorhandenen `public/boutique-check.mjs`.

## Prüfung

73 automatische Tests, TypeScript-Prüfung, Produktionsbuild und 100 isolierte CMS-Integrationschecks erfolgreich. ESLint unverändert mit 2 bereits dokumentierten React-Befunden und 13 Warnungen.

Der Browser-Testkatalog wurde um 3:4-Proportion, symmetrische seitliche Abstände und Kartenkopf-Platzierung ergänzt. Er konnte hier nicht ausgeführt werden: der interne Preview-Relay ist weiterhin nicht verfügbar. Deshalb keine behauptete visuelle Abnahme auf iPhone/iPad/Desktop, keine bestätigte Touchprüfung und keine vollständige Foto-/Fokusprüfung. Das ist eine Grenze meiner Testumgebung, nicht der beim Nutzer sichtbaren Site-Ansicht.

## Individuelle Ausschnitte der vorhandenen Fotos

Nach ausdrücklicher Auswahl „Enger 3:4-Zuschnitt“ am 8. November: quellgebundene Ausschnitte in `cardPhotoFrame` für die vier vorhandenen Motive. Omega: horizontaler Fokus bei 60 %; IWC: unterer Bildbereich mit dezenter 1,12-facher Vergrößerung; Rolex: mittiger Cover-Ausschnitt; Demo: Fokus bei 35 % auf die schwarze Uhr. Die Ausgangsfotos wurden einzeln betrachtet. Das gerenderte Ergebnis konnte wegen des fehlenden internen Preview-Relays nicht im Browser abgenommen werden.

Die Ausschnitte gelten auf Produktkarten der Startseite und Boutique. Originaldateien, Detailfotos und Zoom bleiben unverändert. Dies erzeugt keine separat herunterladbaren 3:4-Dateien. Keine Bildsynthese und keine Änderungen an Uhrendetails. Neue oder ausgetauschte Bilder erben die Ausschnitte nicht; eine explizite Cover-/Positionswahl im CMS hat Vorrang. 74 Tests, TypeScript und Build bestanden.

## Korrektur des Aktionsbereichs – 9. November 2026

Nutzerscreenshot bestätigt: Der Detailbutton wird zu hoch und „Geschichte entdecken“ wandert rechts aus der Karte. Ursache: ältere `height:100%`-Regel für Aktionen plus weiterhin aktives Flex-Wrapping im neuen vertikalen Aktionsbereich. Die veraltete Höhenvorgabe wurde in `showroom.css` entfernt; `editorial-frame.css` verwendet ein einspaltiges Grid mit inhaltsabhängigen Zeilen und explizitem `height:auto`, 100-%-Breite, Textumbruch und mindestens 44 px Bedienhöhe für beide Aktionen. Kompakte Boutique-Karten behalten die bisherige Ausblendung des redaktionellen Links; separate Detailseiten und manuelles Flip-Verhalten bleiben unverändert.

Der Browser-Prüfkatalog kontrolliert nun die Aktionsposition und Kartengrenzen auf der Startseite bei 320–1920 px und in der Desktop-Boutique. Eine alte 4:5-Assertion wurde auf das tatsächlich gewünschte 3:4 korrigiert. Diese Browserchecks sind vorbereitet, aber mangels Preview-Relay nicht ausgeführt. 74 Modulprüfungen, TypeScript, Produktionsbuild und 100 isolierte CMS-Integrationschecks bestanden. Keine Behauptung einer vollständigen visuellen/Funktionsabnahme aller Browserinteraktionen.

## Detailgalerie 4:3 – 9. November 2026

Die Bildflächen der separaten Produktdetailseiten verwenden jetzt zentral `--detail-media-ratio: 4 / 3`, sowohl im Desktop-Mosaik als auch in der mobilen Galerie. Karten bleiben 3:4, Lightbox und Originaldateien unverändert. Bestehende Bildfit-Einstellungen bleiben erhalten; es werden keine Uhren verzerrt oder neue Zustandsdetails erzeugt.

Das bestehende native Scrollmodell erfüllt die gewünschte Fortsetzung: Der Grid-Bereich hat die Höhe der längeren Spalte. Die Textspalte scrollt bis zu ihrem unteren Ende und bleibt anschließend über den dynamischen Sticky-Offset stehen, während die restlichen Bilder im normalen Dokumentfluss weiterlaufen. Am Ende der gemeinsamen Galerie folgen die übrigen Seitenbereiche. Mobile Geräte behalten die einzelne Wischgalerie ohne festgehaltene Textspalte.

Der Nutzer hat für fünf zusätzliche Omega-Aufnahmen ausdrücklich echte Fotos gewählt. Sie sind noch nicht hochgeladen; keine Ersatzbilder oder KI-Produktansichten hinzugefügt. Bei aktuell einem Foto entsteht kein künstlich verlängerter Bildlauf.

74 automatische Tests und TypeScript bestanden. Browser-Prüfkatalog um Detailformat und Sticky-Position ergänzt; interne visuelle QA weiterhin nicht verfügbar. Die Änderungen betreffen die Anzeige, keine neuen exportierten Fotodateien.


## Gallery refinement — 9 November 2026
- Navigation uses measured fractional slide offsets instead of rounded clientWidth multiplication. Slides have explicit zero gaps/margins and their own overflow clip.
- Fine SVG chevrons sit on 30px translucent discs within 44px keyboard/touch targets.
- Desktop detail tiles and mobile detail gallery crop to fill 4:3. First desktop tile spans both columns; all originals remain fitted in the separate lightbox. Photo positions remain CMS-controlled; source assets are unchanged.
- 74 automated tests pass. Browser regression fixture now checks full-bleed detail tiles and hero size. Managed preview relay remains unavailable, so browser appearance and swipe verification could not be completed here.


## Lightbox fit and controlled zoom
- Modal photos are absolutely bounded to the viewport with contain; intrinsic image dimensions cannot stretch grid tracks.
- Every opening starts fitted. Explicit Zoom 2× uses twice the fitted photo size rather than arbitrary original resolution. Fit image restores overview.
- Mouse position pans the enlarged photograph; touch uses native two-axis scrolling; arrow keys pan without changing photos while zoomed. Closing disposes all observers/listeners and restores focus.
- Geometry tests cover portrait/landscape/mobile and resolution independence; browser fixture covers explicit zoom toggling. Browser checks remain unverified because managed preview infrastructure is unavailable.


## Direct click-to-zoom
Detail tiles use a pointer cursor. The modal has no Zoom 2× button: click a photograph to zoom into its clicked detail, click again to fit. Mouse panning starts from that focal point; touch swipe is distinguished from taps; Enter/Space toggles zoom and arrows retain panning. Geometry tests cover focal points and letterboxed areas. Browser QA remains unavailable.
