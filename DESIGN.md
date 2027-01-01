# Watches by Marc · Gestaltung der Version 172

Diese Spezifikation dokumentiert den veröffentlichten Stand. Für die exakte Kaskade gelten die mitgelieferten Originaldateien. Frühere Farbstudien, Bildformate und die Varianten in `design-reviews/` sind keine Freigabe zur Neugestaltung. Die im CMS hinterlegten Inhalte und Bildausschnitte gehören zum Erscheinungsbild.

## Marke und Schrift

Die Wortmarke ist HTML-Text aus `public/header-brand.mjs` und `public/site-copy.mjs`. Oben steht WATCHES, darunter BY MARC. Die feine Linie unter der Marke ist platinfarben. Der leere Zusatz belegt mobil keinen Platz. Die Zeilen bilden gemeinsam einen Link zur Startseite. Die Markenzeichen von IWC, Omega und Rolex liegen unverändert unter `public/brand-logos/`. Das Favicon existiert in SVG und ICO.

| Rolle | Ausführung |
| --- | --- |
| Lauftext, Navigation, Bedienelemente | DM Sans 400, 500, 600 mit Arial und sans-serif als Ersatz |
| Redaktionelle Überschriften | Libre Caslon Display 400, danach Georgia und serif |
| Große Wortmarke | DM Sans 400, 18 px, Zeilenhöhe 1,15, Laufweite 0,24 em, 8 px Zeilenabstand, Linie 38 × 1 px |
| Mobile Wortmarke bis 760 px | 0,875 rem, Zeilenhöhe 1,15, Laufweite 0,2 em, Abstand 4 px, Linie 28 × 1 px |
| Lange Texte | Lesemaß 68 ch als gemeinsamer Wert. About-Fließtext 1,125 rem bei Zeilenhöhe 1,85, bis 600 px 1 rem |
| About und Anfrage-Titel | About clamp(2,5 rem, 5,5 vw, 6 rem), Anfrage clamp(2,5 rem, 5 vw, 5,5 rem), Zeilenhöhe 1,08 |

In CSS gilt der Punkt als Dezimalzeichen. Die genauen Einzelregeln, darunter abweichende Schriftgrößen im Adminbereich, bleiben erhalten. Google Fonts wird in `public/refinement.css` und `app/admin/admin.css` eingebunden.

## Farbrollen und Oberflächen

Die Farbrollen von „Frankfurter Zeit“ stehen in `public/heritage-tokens.css`. Das Attribut `data-wbm-theme="quartz"` auf dem HTML-Element aktiviert sie in beiden Sprachen. Die Verwaltung verwendet über `:root:has(.cms)` dieselbe Palette.

| Verwendung | Wert |
| --- | --- |
| Kopfzeile und Fußzeile | Tiefschwarz #111214 |
| Unterzeile auf Tiefschwarz | #E7E6DB |
| Schrift auf Schwarz | Elfenbein #F9F6EF |
| Anfrage-Einstieg und Auswahlflächen | Mineralgrau #E7E9E8 |
| Boutique-Seiteneinstieg | Elfenbein #F9F6EF |
| Journal-Seiteneinstieg | Anthrazit #242323 |
| About-Seiteneinstieg | Tiefschwarz #111214 |
| Boutique, Neuheiten und Leseflächen | Papierweiß #F7F6F2 |
| Karten, Galeriebedienung, Suchfläche und Eingabefelder | Porzellan #FDFCF9 |
| Überschriften, Modellnamen, primäre Aktion | Anthrazit #242323 |
| Akzente auf hellen Flächen | Graphit #55565B |
| Akzente auf dunklen Flächen und Logo-Unterstreichung | Platin #D2D1CF |
| Sekundärtexte | Warmgrau #595650 |
| Dekorative Trennlinien | Kiesel #D3D0C9 |
| Eingaberänder | Zinn #7E776F |
| Primäre Aktion bei Mausberührung | Dunkelgrau #393A3E |
| Deaktivierte Schaltfläche „Anfrage senden“ | Warmgrau #595650 auf Mineralgrau #E7E9E8 |
| Fotogrund und Bildansicht | #111214 |
| Reserviert, Warnung, Fehler, Erfolg | #55565B, #765321, #9B3038, #28604D |

Platin auf Tiefschwarz erreicht rechnerisch 12,28 zu 1. Graphit auf Papier erreicht 6,77 zu 1 und auf Mineralgrau 6,00 zu 1. Diese Werte gelten für die Vollfarben. Interaktive Zustände zusätzlich durch Linien, Form oder Beschriftung markieren. Uhrenfotos behalten ihre Originalfarben.

### Headerstudio: Layout-Feinschliff aus JSON

Die drei Muster des Studios sind lokale, statische WebP-Kacheln. Sie erscheinen nur hinter den Seiteneinstiegen; die globale Navigation und die Fußzeile bleiben einfarbig tiefschwarz.

| Einstieg | Farbe | Textur | Kachelgröße | Deckkraft | Fokus / Reichweite | Schleier |
| --- | --- | --- | ---: | ---: | --- | ---: |
| Boutique | #F9F6EF | Leinen | 120 px | 58 % | 36 % / 54 % | 72 % |
| If you would ask me | #242323 | Horizontalschliff | 252 px | 27 % | 48 % / 54 % | 45 % |
| About | #111214 | Tapisserie | 151,2 px | 35 % | 91 % / 69 % | 54 % |

Der weich auslaufende Schleier der jeweiligen Grundfarbe schützt die Kontraste hinter dem Text. Die Mindesthöhe beträgt für Journal 253 px, für Boutique und About ab 951 px 286 px, bis 950 px 220 px und bis 690 px 192 px; bei längerem Inhalt wächst die Fläche. Seiteneinzug 5 %, Textabstände 19 / 16 / 13 px. Boutique und About sind auf allen Größen gestapelt, Journal nur ab 951 px zweispaltig (68:32). Bestehende Schriftfamilien und Titelgrößen bleiben erhalten. Die drei Rubriken stehen mit feiner horizontaler Linie über dem Titel. Boutique: Versand, Standort und authentifizierte Auswahl mit filigranen Icons und responsivem Umbruch; Titel und Katalog ab 951 px auf 5 % ausgerichtet. Journal: Content Corner, englischer Begleittext am unteren Rand der Titelzeile, Alle Beiträge und Aus dem Journal; bestehende Artikel und Werkzeuge bleiben erhalten. About: Behind the scenes, Titel und Unterzeile gestapelt, erste Geschichte darunter einspaltig mit vollständigem Originaltext. Journal/​About-Titel in Elfenbein. CMS-Texte bleiben bearbeitbar; bekannte Alttexte werden durch die freigegebenen neuen Rubriken ersetzt, ohne die Datenbank umzuschreiben. Nebeninformationen bleiben mindestens 14 px (Boutique) beziehungsweise 16 px (Lesetext). Bei erzwungenen Farben entfällt die Textur. Der dritte Boutique-Hinweis ist im vorhandenen Textbereich der Verwaltung pflegbar; kein neues Studio im CMS. Das historische Guilloché-Modul bleibt im Quellcode, wird im Journal aber nicht mehr geladen.

### Ruhiger Rahmen

Die globale Kopf- und Fußzeile der Besucherseiten sind einfarbig in Tiefschwarz (#111214), ohne Textur oder Relief. Wortmarke, Navigation, Kontraste, Abstände und responsive Breakpoints bleiben unverändert. Die Tapisserie bleibt ausschließlich im About-Seiteneinstieg gemäß Headerstudio. Die Verwaltung ist nicht betroffen.

## Aufbau und Interaktionen

- **Flächen** laufen über die verfügbare Breite. Die gemeinsame Randvariable beträgt `clamp(20px,4%,96px)`. Der redaktionelle Abschnittsabstand beträgt `clamp(40px,6vw,104px)`. Komponenten können lokal abweichen. Die Breite des Inhaltscontainers entscheidet über die Anzahl der Uhrenkarten.
- **Header** in glattem Tiefschwarz ohne Tapisserie und mit zweizeiliger Wortmarke. Auf allen Besucherseiten durchgehend über die volle verfügbare Breite im normalen Seitenfluss, ohne Außenabstand, Rahmen, Eckenradius oder Schatten. Auf der Startseite folgt direkt der Einstieg in die Boutique. Die Mindesthöhe beträgt 96 px, bis 940 px Breite 82 px und bis 760 px Breite 72 px. Der obere sichere Bildschirmrand kommt hinzu. Sichere seitliche Bildschirmränder werden in den Innenabständen berücksichtigt. Das geöffnete mobile Menü führt die schwarze Fläche über die volle Breite fort. Kein Suchfeld im Header. Suche und Filter bleiben in der Boutique. Die Hauptnavigation sitzt am Desktop mittig, die Anfrage rechts mit Platinkontur. Bis 940 px öffnet die Menütaste die vier Links. Escape, Fokuswechsel aus dem Header und Tippen außerhalb schließen die Liste. Ohne JavaScript bleiben die Links sichtbar.
- **DE/EN** verwendet eine platinfarbene Linie unter der aktiven Sprache. Die Bedienflächen messen mindestens 44 × 44 px. Bis 650 px Breite erscheint nur das aktuelle Kürzel, ein Tipp wechselt die Sprache. Die Ziele der Sprachlinks müssen von der allgemeinen Sprachanpassung ausgenommen bleiben. Pfad, Suchparameter und Sprungmarke erhalten.
- **Einstieg** mit einer einzigen sichtbaren Hauptüberschrift aus `boutiqueTitle` und bis zu drei Hinweisen. Die Themenzeile bricht bei Bedarf um. Bis 65 rem steht sie unter der Überschrift, bis 48 rem stehen die Hinweise untereinander. Die Listenansicht richtet den Einstieg an der begrenzten Inhaltsbreite der Liste aus. Der Server liefert diese Texte bereits im HTML. Die früheren Hero-Motive und ihre Bedienelemente entfallen auch in der Vorschau. Die Originaldaten bleiben im CMS erhalten.
- **Katalog** ist auf der Startseite bei `#uhren` eingebunden. Filter, aktive Auswahlen, Zurücksetzen, Sortierung und URL-Zustand bilden eine Einheit. Bis 640 px wechselt das Filterformular in einen Dialog. Die Markenleiste verwendet natives horizontales Scrollen.
- **Produktkarte:** rahmenlose Galerie auf Papierweiß, Foto 4:5, keine Rundung oder Schatten. Merklistensymbol oben rechts und Buchsymbol oben links als warme, kreisförmige Overlays. Bildwahl als mittige, transparente Linien unter dem Foto. Die Listenansicht bleibt quadratisch mit separater Navigation. Eine offene Geschichte nutzt bei genügend Breite zwei Spalten, sonst den gesamten Rasterbereich.
- **Produktdetail**: rahmenlose 4:5-Galerie mit maximal 36 rem. Auf dem PC ab 1200 px (sowie ab 1000 px bei weniger als 600 px Höhe) zweispaltiger Editorial Spread: Foto links, Inhalt rechts (1,15:1), 32–64 px Abstand, bis 76 rem Gesamtbreite. Beide Spalten beginnen auf einer Höhe und scrollen natürlich mit der Seite. Bei 720–1199 CSS-Pixeln und mindestens 600 px Fensterhöhe zweispaltiger Tablet-Spread: Foto links, Inhalt rechts (1,04:1), 24–44 px Abstand, bis 66 rem Gesamtbreite. Maßvolle, höhenbegrenzte Leitfoto-Breite, Titelgröße 2–2,8 rem, engere Abstände. Auf Tablets und PCs steht unter dem Leitfoto ein rahmenloser Contact Sheet mit den übrigen Aufnahmen in zwei 4:5-Spalten, 8 px Abstand horizontal und vertikal, einzelne letzte Aufnahme linksbündig in der ersten Rasterspalte; die rechte Spalte bleibt frei. Das aktuelle Leitfoto wird nicht dupliziert. Die Galerie scrollt mit der Seite. Tippen auf ein Detailfoto öffnet direkt die Originalansicht und kehrt beim Schließen zum selben Raster zurück. Das Raster gilt für alle Fenster ab 720 px bei mindestens 600 px Höhe sowie ab 1000 px unabhängig von der Fensterhöhe. Technische Daten nutzen auf Tablets und PCs feste 40/60-Spalten für Bezeichnung und Wert, damit längere Werte nicht einzelne Buchstaben der Bezeichnung umbrechen. Unter 720 px (sowie bis 999 px Breite bei weniger als 600 px Höhe) zeigt die einspaltige Smartphone-Komposition das große 4:5-Leitbild mit einer kompakten, mittigen 4:5-Vorschaubildreihe direkt darunter. Alle Fotos erscheinen in ihrer ursprünglichen Reihenfolge; fünf Fotos passen bei üblichen Smartphone-Breiten nebeneinander (5 px Abstand, Mindestbedienfläche 44 px, maximal 76 px breite Bilder). Bei mehr Fotos ist die Leiste horizontal scrollbar. Die aktive Auswahl erhält eine dezente 2 px starke Linie. Antippen wechselt das Leitbild, Swipe und Tastatur bleiben erhalten. Es folgen Marke, Modell, Referenz, Preis und Anfrage. Titelgröße 2–2,7 rem, 24 px Abstand zwischen Galerie und Inhalt. Fotos füllen die Fläche proportional vollständig aus; die im CMS gespeicherte Fokusposition wird berücksichtigt. In der Smartphone-Galerie und im Tablet-/PC-Raster bleibt der Bildzähler als zugängliche Ansage erhalten. Hover-Pfeile nur bei feinem Mauszeiger, auf jeder Aufnahme einheitlich über der Fotoebene; nach Verlassen des Fotos ausgeblendet, außer bei sichtbarem Tastaturfokus.  das gesamte Foto öffnet die Ansicht mit einem Tap. Die tiefschwarze Vollbildansicht zeigt immer das vollständige Original, unabhängig vom Format und Ausschnitt. Modellname zentral oben, dezente runde Zoom-/Schließen-Symbole, Vorschaubildleiste unten; Zoom mit dunklen Scrollleisten, Verschieben, Swipe, Tastatur und Rückkehr zum gewählten Bild.
- **Abschluss der Startseite** Nach der Boutique mit dem Angebotshinweis folgt direkt die einfarbig tiefschwarze Fußzeile. Im Menü bleiben About und Journal erreichbar. Der vollständige Text von Marc steht auf der About-Seite.
- **Journal und About** verwenden die Überlagerungen aus ivory-noir.css. Die Regeln des Reading Room für das Journal stehen weiter unten. Das große About-Intro und die FAQ-Aufklappfelder behalten ihre Abstände. Einzelartikel haben eigene Metadaten und Links. Das Journal-Mosaik bleibt als Modul erhalten. Die Startseitenantwort von Version 104 entfernt die frühere Journal-Sektion.
- **Anfragen und Verwaltung** verwenden die bestehenden Formulare, Statusmeldungen, Fotoauswahl und Validierung. Die Adminansicht besitzt ein eigenes Stylesheet in `app/admin/admin.css`. Vorschau, Veröffentlichung und Entwurf bleiben getrennt.

### Verwaltung

Die Übersicht unter `/admin` nutzt die CMS-Entwurfsdaten. Sie zeigt den Boutique-Titel der Startseite, bis zu fünf Uhren und drei Artikel in der Sortierung der Website. Entwürfe sind als solche gekennzeichnet. Die Karten öffnen direkt den passenden Editor. Fotos stehen jeweils an der Oberkante, kurze und lange Titel beginnen auf derselben Höhe. Die Karten übernehmen die Preisformatierung der Boutique; nicht bestätigte historische Modellporträts werden intern als solche behandelt.

Die Kopfzeile verwendet Tiefschwarz mit Tapisserie-Relief und die platinfarbene Wortmarke. Die aktive Seite ist unterstrichen. Bis 1060 px ersetzt ein Auswahlfeld die horizontale Navigation. Liste und Einzelbearbeitung haben dort eigene Ansichten. Bis 760 px stehen zwei Uhren nebeneinander, Artikel untereinander.

- Unter „Startseite“ lassen sich die sichtbare Hauptüberschrift sowie die drei Hinweise bearbeiten. Die früheren Bildfelder und Folientexte bleiben im Datenmodell und im Export. Die Verwaltung blendet sie aus.
- Boutique und „If you would ask me“ enthalten Suchfelder, Sichtbarkeitsfilter und die Texte der jeweiligen Seite. Bilder, weitere Angaben und Verknüpfungen sind aufklappbar.
- About bündelt Geschichte, Motivation, Auswahl, Kontakt und FAQ. Anfragen zeigt die interne Empfängeradresse und den Versandstatus der aktiven Website.
- Kopf & Fuß enthält Wortmarke, Navigation und Fußzeile. Mediathek und Englisch sind gemeinsame Werkzeuge. Export und Neuladen liegen am Seitenende.
- `app/admin/sections.mjs` legt aktive Textfelder, Listenreihenfolge und Vorschauziele fest. Bei neuen Bereichen die deutsche Bearbeitung und die englische Textauswahl zusammen prüfen. Das Ausblenden historischer Felder darf die gespeicherten Werte nicht löschen.

### Contemporary Quiet Luxury · Galerie

Die Produktübersicht übernimmt die bestehende Palette und die Schriftfamilien. Fotos im 4:5-Format füllen die rahmenlose Kartenfläche; kein Radius, Schatten, Badge oder zusätzlicher Trenner. Die Galerie verwendet dieselbe Hintergrundfläche wie die Umgebung. Desktop: 24 px transparente Auswahlfläche unter dem Foto und 4 px Abstand zum Text, Marke links in DM Sans 12 px/600 und 0,08 em Laufweite, Preis rechts in DM Sans 19 px/600 auf gemeinsamer Grundlinie; darunter Modell in Libre Caslon Display 24 px/400, Referenz 13 px und vorhandenes Baujahr bzw. Durchmesser 12 px. Reservierungsstatus bleibt bei Bedarf sichtbar. Alle Uhren zeigen einen Betrag oder „Preis auf Anfrage“.

Mobil bis 640 px: 14 px Außenrand, 8 px Bildabstand, 12 px Textinset, 11 px Marke/600, Modell 18 px/400, Referenz und technische Daten 12 px, Preis 18 px/600. Reihenfolge Marke, Modell, Referenz, vorhandenes Baujahr und Durchmesser, Preis. 18 px Mindestabstand vor dem Preis; Flexbox und natürliche Rasterhöhe richten die Preisblöcke pro Zeile aus, bei schmalen Karten mit Platz für zwei Zeilen. Lange Titel und Referenzen umbrechen ohne Abschneiden.

Merklisten- und Buchsymbol sind kreisförmig, sichtbar 36 px bei 44 × 44 px Bedienfläche; Farbe Porzellan mit 88 % Deckkraft, 17 px Anthrazit-Icons, 1,5 px Strichstärke, 12 px sichtbarer Abstand zur Fotokante. Die Pfeile entfallen mobil und auf Touch-Ansichten, Desktop mit feinem Mauszeiger zeigt sie nur bei Hover oder sichtbarem Tastaturfokus auf der jeweiligen Karte; nach Mausklick und Verlassen der Karte bleiben die Pfeile nicht sichtbar. 180 ms Ein-/Ausblenden, ohne Animation bei reduzierter Bewegung. Auf allen Galeriegrößen: mittige, anklickbare 12 px breite Linien unter dem Foto auf transparentem Hintergrund (1 px Zinn inaktiv, 2 px Anthrazit aktiv), 24 × 24 px Bedienfläche pro Linie. Zähler bleibt als zugängliche Ansage. Horizontaler Swipe und Tastaturbildwahl bleiben erhalten; vertikales Scrollen und Pinch-Zoom werden durch die vorhandene Touch-Action zugelassen. Modelllinks nur bei Desktop-Hover unterstrichen; sichtbarer Tastaturfokus in Galerie und Liste. Die Breitling verwendet dieselbe Geschichtenfunktion. Beim Öffnen der Detailseite bleibt das gewählte Bild erhalten. Kein Beispiel- oder Modellporträt-Hinweis und keine erfundenen Daten. Die Liste, Filter und Daten bleiben unverändert. Die Detailgalerie ist gesondert beschrieben.

### Kartenraster nach verfügbarer Breite

| Container | Spalten | Abstand |
| --- | ---: | ---: |
| unter 560 px | 1 | 12 px |
| 560 bis unter 870 px | 2 | 12 px |
| ab 870 px | 3 | 16 px |

Bis einschließlich 640 px Fensterbreite gilt das mobile Raster: ab 288 px verfügbarer, schriftgrößenbereinigter Inhaltsbreite zwei Spalten, darunter eine. Größere Grundschrift reduziert die Zahl der Spalten. Vertikaler Zeilenabstand 32 px am Desktop, 24 px mobil. Liste und Neuheitenleiste behalten ihre eigenen Schwellen und Maße.

### Bilder

`public/photo-presentation.mjs` definiert die Vorschauformate. Die bestehende CMS-Vorschau für Karten bleibt 1 zu 1, Details 4 zu 5 und Kabinett 4 zu 3. Die Besuchergalerie stellt Karten dagegen 4 zu 5 dar; Liste und Neuheiten bleiben quadratisch. Der gespeicherte Bildausschnitt wird weiterverwendet. Journal groß 3,6 zu 1, klein 1,75 zu 1, mobil 350 zu 440. Diese Werte beschreiben die Bildausschnitt-Vorschau. Die sichtbaren Flächen können durch responsive Mindesthöhen abweichen. Die Karte verwendet `cover`. Die Detailgalerie und die zugehörige CMS-Vorschau verwenden stets `cover`, auch bei älteren `contain`-Vorgaben; das Vollbild verwendet immer `contain`. Bei abweichendem Originalformat kann der randfüllende Ausschnitt Teile des Originalfotos ausblenden. Die Fokusposition bleibt einstellbar. Position je Kontext aus `framing`, sonst aus der gespeicherten Ausrichtung oder der Mitte. Originaldateien bleiben unverändert. Varianten nur unter den vorgesehenen IDs und mit korrekten Breiten nutzen.

### Reading Room · Variante A

Die Journalübersicht beginnt unter der Navigation mit der Überschrift und Einleitung auf Anthrazit mit Horizontalschliff. Die Akzentwörter erscheinen in Platin. Darunter folgen auf Papierweiß die Zeile mit Rubrik, Suche und Leseliste sowie die Beiträge. Der Lesebereich und Einzelartikel verwenden Anthrazit und Graphit. Das CMS bestimmt den Wortlaut. Die Textstile in Libre Caslon Display und DM Sans bleiben erhalten.

Der neueste Beitrag steht links mit großem Foto und rechts mit Rubrik, Überschrift, Einstieg und Leselink. Der Wechsel erfolgt manuell per Pfeil, Tastatur oder Wischbewegung. Die übrigen Beiträge stehen darunter. Bei aktiver Suche, Themenwahl oder Leseliste erscheinen nur Treffer ohne doppelten Leitartikel. Bei höchstens 730 px Innenbreite steht der Text unter dem Titelbild. Die weiteren Beiträge wechseln bei 950 px auf zwei, bei 510 px auf eine Spalte.

Die Artikelseite verwendet eine zentrierte Überschrift, die Bildvorgaben des CMS und eine Initiale am Textanfang. Lesegröße, Fortschrittsanzeige, Verweise und Beispielkennzeichnung bleiben erhalten. Die Leseliste speichert Artikelkennungen lokal unter `wbm-reading-list-v1` und bleibt von der Merkliste der Uhren getrennt.

Die zusätzliche Datei `reading-room.css` folgt nur auf den Journal- und Artikelrouten nach `collection.css`. Im Browser bei 320, 390, 768, 1024, 1440 und 1920 px sowie mit vergrößerter Schrift prüfen. Besonders auf lange Titel und Rubriken, fehlende Fotos, Bildwechsel, Fokus, Lesezeichen und den Rücksprung zur Suche achten.

### Responsive Listenansicht

Filter, Ansichtswechsel, Uhren und Hinweis bilden in der Liste eine gemeinsame Spalte mit maximal 70 rem Breite. Die Galerie behält ihr eigenes Raster. Das quadratische Foto bleibt links, das Lesezeichen rechts oben neben der Marke. Die Geschichte öffnet sich unter der Uhr.

- Ab 43 rem verfügbarer Katalogbreite steht die Bildsteuerung rechts unter den Daten. Das Foto nimmt die Höhe beider Zeilen ein, bis 224 px Seitenlänge.
- Bei weniger Platz läuft die Bedienzeile unter Foto und Daten über die volle Kartenbreite.
- Unter 30 rem Kartenbreite stehen Marke und Status untereinander. Pfeile und Bildzähler ersetzen die einzelnen Bildmarkierungen. Die Wischgeste bleibt erhalten.
- Unter 17 rem Katalogbreite folgen die Daten unter dem Foto. Bei sehr schmalen Karten bleibt das Buchsymbol mit zugänglicher Beschriftung erhalten.

## Kaskade der öffentlichen Seiten

Zuerst `heritage-tokens.css` und der Inline-Stil aus `app/site-template.ts`. Es folgen die Dateien aus `public/` in der vom Server erzeugten Reihenfolge.

1. refinement.css, cms-public.css, collectibles.css, boutique.css, showroom.css
2. journal.css, article.css, heritage.css, cabinet.css, inquiries.css, i18n/language.css
3. catalog-responsive.css, watch-detail.css, midnight-theme.css, editorial-frame.css, editorial-folio.css
4. responsive-shell.css, journal-mosaic.css
5. ivory-noir.css, about-tapisserie.css, collection.css
6. Im Journal und in Artikeln zusätzlich reading-room.css
7. safari-edge.css
8. masthead.css für die gemeinsame Navigation mit einfarbig tiefschwarzem Header. Für den Menüschalter lädt site-content.js das Modul header-menu.mjs.
9. header-studio.css für die drei Seiteneinstiege mit statischen WebP-Texturen.

Die Besucherseiten verwenden `viewport-fit=cover` und `theme-color` in Tiefschwarz (`#111214`). Bei Unterstützung von `-webkit-touch-callout` und bis einschließlich 760 CSS-Pixeln Breite erhält der Dokumenthintergrund das Tiefschwarz der Fußzeile. Der Hauptbereich bleibt hell. Kopfzeile, Fußzeile und Seitenränder berücksichtigen die sicheren Abstände des Geräts. Bei breiteren Ansichten, auch im Querformat, greift diese zusätzliche CSS-Regel nicht. Die Farbe der nativen Browserleisten kann abweichen.

Ältere Deklarationen wie ein früheres Kartenformat werden später überschrieben. Vor Eingriffen die berechneten Stile der konkreten Komponente prüfen. Der [Regelindex](docs/CSS-INDEX.md) dokumentiert den Export V104. Für die neueren Katalogfarben gelten die aktuellen CSS-Dateien.

## Abnahme vor dem Wechsel der Domain

Die alte und neue Seite mit identischer Sprache, Filterung, Schriftladung, Katalogansicht und Zoomstufe vergleichen. Ansichten mit 320, 390, 768, 1024, 1440 und 1920 px sowie die Rastergrenzen beidseitig prüfen. Tastaturfokus, Touch, 200 % Textzoom, reduzierte Bewegung und erzwungene Farben berücksichtigen. Keine horizontalen Überläufe der Gesamtseite. Gezielte Leisten dürfen scrollen. Diese Matrix ist ein Prüfplan. Ergebnisse des Exports stehen in `docs/EXPORT.md`.


## V163 – Verbindliche Artikelgestaltung

Der [Journal-Standard](docs/editorial-policy.md) ersetzt frühere Artikelbild- und Typografieregeln: genau ein Titelmotiv in natürlichem Seitenverhältnis ohne Beschnitt, dezenter lizenzgerechter Bildnachweis, kein Dropcap bei Guides, ein Inhaltsverzeichnis für längere Beiträge, responsive Titel und Kapitelüberschriften mit natürlichem Umbruch, Seitenbreite max. 720 px, Schriftgrößen 19 / 18 / 17 px, gleiche Schriften und Farbwelt. Die ursprünglichen Artikeltexte werden nicht umgeschrieben. Alle anderen freigegebenen Site-Designvorgaben bleiben unverändert.


## Landingpage V164

Die Galerie zeigt bis 1366 px die Hauptuhr neben bis zu drei Alternativen. Nur die Seitenleiste hat Warmgrau #E7E6DB und einen 1 px starken Rahmen #BDBAB1. Auf breiteren Displays stehen drei Karten nebeneinander. About und Kontakt bilden ein Duo mit papierweißem Abstand. Maßgeblich ist public/landing.css.

Ab V165 oberhalb von 1366 px durchgängig 5 % Seitenabstand auf der Landingpage. Äußere Servicehinweise und Kartentexte bündig zu den Fotokanten.

V166 · Mehr entdecken unter dem Journalbeitrag mit zwei Plattformkarten, mobil gestapelt. Pfeile und Hover nur bei hinterlegtem Ziel.

V167 · public/copper.css verwendet #7D503A auf Papier und #D8AD94 auf dunklem Grund. Maximal ein Wort je ausgewählter redaktioneller Überschrift. Logo-Linie und ausgewählte Interaktionen mit Kupfer. Preise, Modelle und Lesetext neutral.

V168 · Boutique mit separater Symbolleiste, Tiefschwarz und Kupfer. Frosted 44 %, Größe 89 %, Position 40/100 %, Reichweite 103 %, Schliff 0°, Licht 80°, Innenabstand 52 px, Textabstand 22 px. Mobile Anpassungen wie im Studio.

V169 · Die Geschichte folgt dem Spaltenraster von Motivation und Auswahl. Bis 900 px bleibt die Darstellung einspaltig.

V170 · Startseite mit #F5F4F0 um About und Kontakt, 24 px außen, bis 1100 px 20 px, bis 760 px 16 px. Abstand 12 px, Verhältnis 60 zu 40, mobil gestapelt. About-Karte und About-Intro verwenden Grande Schräglicht (−12°, Licht 154°, Stärke 55 %, mobil reduziert, Spitzenlichter für Kontrast begrenzt).

V171 · Mobile Boutique bis 740 px mit 16 px Abstand zum Titel und 0,16 em Laufweite im Untertitel.
