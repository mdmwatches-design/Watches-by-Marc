# Watches by Marc · Gestaltung der Version 137

Diese Spezifikation dokumentiert den veröffentlichten Stand. Für die exakte Kaskade gelten die mitgelieferten Originaldateien. Frühere Farbstudien, Bildformate und die Varianten in `design-reviews/` sind keine Freigabe zur Neugestaltung. Die im CMS hinterlegten Inhalte und Bildausschnitte gehören zum Erscheinungsbild.

## Marke und Schrift

Die Wortmarke ist HTML-Text aus `public/header-brand.mjs` und `public/site-copy.mjs`. Oben steht WATCHES, darunter BY MARC. Die feine Bronzelinie bleibt erhalten. Der leere Zusatz belegt mobil keinen Platz. Die Zeilen bilden gemeinsam einen Link zur Startseite. Die Markenzeichen von IWC, Omega und Rolex liegen unverändert unter `public/brand-logos/`. Das Favicon existiert in SVG und ICO.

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

Aufbau, Typografie, Inhalte und Bedienung entsprechen Version 135. Aus Version 136 bleibt ausschließlich die Farbpalette „Frankfurter Zeit“ erhalten. Das bisherige Attribut `data-wbm-theme="quartz"` auf dem HTML-Element aktiviert die Farben in `public/heritage-tokens.css`. Die Verwaltungsansicht verwendet über `:root:has(.cms)` dieselbe Palette. Die öffentlichen Seiten verwenden dieselben Farbrollen in beiden Sprachen.

| Verwendung | Wert |
| --- | --- |
| Kopf- und Fußzeile | Tiefschwarz #111214 |
| Schrift auf Schwarz | Elfenbein #F9F6EF |
| Zwischenleiste, About und Anfrage-Einstieg | Leinen #EAE7DF |
| Boutique, Neuheiten und Leseflächen | Papierweiß #F7F6F2 |
| Karten, Galeriebedienung, Suchfläche und Eingabefelder | Porzellan #FDFCF9 |
| Überschriften, Modellnamen, primäre Aktion | Anthrazit #242323 |
| Akzente auf hellen Flächen | Dunkle Bronze #824E30 |
| Akzente auf dunklen Flächen und Logo-Unterstreichung | Florentiner Bronze #E0B182 |
| Sekundärtexte | Warmgrau #595650 |
| Dekorative Trennlinien | Kiesel #D3D0C9 |
| Eingaberänder | Zinn #7E776F |
| Primäre Aktion bei Mausberührung | Dunkelbraun #42362E |
| Deaktivierte Schaltfläche „Anfrage senden“ | Warmgrau #595650 auf Leinen #EAE7DF |
| Fotogrund und Bildansicht | #111214 |
| Reserviert, Warnung, Fehler, Erfolg | #824E30, #765321, #9B3038, #28604D |

Die helle Bronze erreicht auf Schwarz einen rechnerischen Kontrast von 9,62 zu 1. Die dunkle Bronze erreicht auf Papier 6,30 zu 1 und auf Leinen 5,51 zu 1. Interaktive Zustände zusätzlich durch Linien, Form oder Beschriftung markieren. Die Linie unter der Wortmarke verwendet die helle Bronze. Der mobile Filter verwendet dieselben Rollen wie die Suche. Keine Farbfilter auf Uhrenfotos.

Der Header verwendet `public/ornaments/micro-quartz.svg` bei 20 % Deckkraft, bis 760 px Breite 14,4 %. Der Footer bleibt einfarbig mit hellem Tastaturfokus. Auf About verläuft die helle Tapisserie aus `public/ornaments/micro-stone.svg` von transparent links zu sichtbar rechts. Die Deckkraft beträgt 51 %, bis 760 px Breite 26 %. „Watches“ und „Marc“ stehen in dunkler Bronze auf Leinen. Im Modus erzwungener Farben entfällt die Dekoration. Die CSS-Versionskennungen in `app/site-response.ts` bei Änderungen gemeinsam aktualisieren.

## Aufbau und Interaktionen

- **Flächen** laufen über die verfügbare Breite. Die gemeinsame Randvariable beträgt `clamp(20px,4%,96px)`. Der redaktionelle Abschnittsabstand beträgt `clamp(40px,6vw,104px)`. Komponenten können lokal abweichen. Die Breite des Inhaltscontainers entscheidet über die Anzahl der Uhrenkarten.
- **Header** in Tiefschwarz mit dezenter Tapisserie und zweizeiliger Wortmarke. Auf allen Besucherseiten durchgehend über die volle verfügbare Breite im normalen Seitenfluss, ohne Außenabstand, Rahmen, Eckenradius oder Schatten. Der Hero beginnt direkt unter dem Header. Die Mindesthöhe beträgt 96 px, bis 940 px Breite 82 px und bis 760 px Breite 72 px. Der obere sichere Bildschirmrand kommt hinzu. Sichere seitliche Bildschirmränder werden in den Innenabständen berücksichtigt. Das geöffnete mobile Menü führt die schwarze Fläche über die volle Breite fort. Kein Suchfeld im Header. Suche und Filter bleiben in der Boutique. Die Hauptnavigation sitzt am Desktop mittig, die Anfrage rechts mit Bronzekontur. Bis 940 px öffnet die Menütaste die vier Links. Escape, Fokuswechsel aus dem Header und Tippen außerhalb schließen die Liste. Ohne JavaScript bleiben die Links sichtbar.
- **DE/EN** verwendet eine bronzefarbene Linie unter der aktiven Sprache. Die Bedienflächen messen mindestens 44 × 44 px. Bis 650 px Breite erscheint nur das aktuelle Kürzel, ein Tipp wechselt die Sprache. Die Ziele der Sprachlinks müssen von der allgemeinen Sprachanpassung ausgenommen bleiben. Pfad, Suchparameter und Sprungmarke erhalten.
- **Hero** zeigt bis zu drei Motive. Bildpositionen, Überschriften und Handlungsziele stammen aus dem CMS. Der Bildwechsel erfolgt manuell. Ein Tipp auf eine Linie wählt das zugehörige Motiv aus. Die aktive Linie schaltet zum nächsten Bild, vom letzten zurück zum ersten. Wischen und die Pfeiltasten bei fokussierter Steuerung sind ebenfalls möglich. Bei nur einem Motiv entfällt die Steuerung. Die transparente Bedienfläche sitzt 18 px vom rechten und 13 px vom unteren Rand entfernt. Pro Bild hat sie eine 27 × 44 px große Taste mit einer 19 px langen Linie und 8 px sichtbarem Abstand zur nächsten Linie. Die Grundlinien sind 1 px stark, #F7F6F2 bei 39 % Deckkraft. Die aktive Linie ist 2,5 px stark, #E0B182 bei 72 % Deckkraft. Die Bildhöhe hat als Minimum `clamp(400px,33vw,640px)`, bis 760 px `clamp(440px,115vw,680px)`. Textverlauf und Steuerelemente liegen über dem Bild.
- **Katalog** ist auf der Startseite bei `#uhren` eingebunden. Filter, aktive Auswahlen, Zurücksetzen, Sortierung und URL-Zustand bilden eine Einheit. Bis 640 px wechselt das Filterformular in einen Dialog. Die Markenleiste verwendet natives horizontales Scrollen.
- **Produktkarte** verwendet einen randfüllenden quadratischen Bildbereich und eine getrennte Navigationsleiste. Die Galerie hat 44-px-Pfeiltasten. Die porzellanweiße Karte mit feinem silbergrauem Rand hat einen Radius von 10 px und eine Übergangsdauer von 340 ms. Bei ausreichender Breite erstreckt sich die offene Karte über zwei Spalten. Sonst stehen die Informationen untereinander. Die Bildfläche bleibt beim Öffnen unverändert.
- **Produktdetail** zeigt eine Galerie im Format 4 zu 3. Ab 1000 px Breite und 780 px Höhe kann sie mit 24 px Abstand oben stehen bleiben. Bis 800 px gelten die kompakten Regeln. Bildwechsel, Wischgesten, Zoom, Verschieben, Tastatursteuerung und Rückkehr zum Auslöser zusammen prüfen.
- **About-Teaser** auf der Startseite zeigt aus dem ersten Absatz höchstens zwei Sätze mit einem Richtwert von 160 Zeichen. Nach einem vollständigen Satz steht kein zusätzliches Auslassungszeichen. Ist schon der erste Satz zu lang, endet der Auszug an einer Wortgrenze mit „ …“. Der Link „Mehr über Watches by Marc“ führt zu `/about`. Für alle Bildschirmbreiten gilt derselbe Text mit natürlichem Umbruch. Der vollständige CMS-Text bleibt erhalten.
- **Journal und About** verwenden die Überlagerungen aus ivory-noir.css. Die Regeln des Reading Room für das Journal stehen weiter unten. Das große About-Intro und die FAQ-Aufklappfelder behalten ihre Abstände. Einzelartikel haben eigene Metadaten und Links. Das Journal-Mosaik bleibt als Modul erhalten. Die Startseitenantwort von Version 104 entfernt die frühere Journal-Sektion.
- **Anfragen und Verwaltung** verwenden die bestehenden Formulare, Statusmeldungen, Fotoauswahl und Validierung. Die Adminansicht besitzt ein eigenes Stylesheet in `app/admin/admin.css`. Vorschau, Veröffentlichung und Entwurf bleiben getrennt.

### Verwaltung

Die Übersicht unter `/admin` nutzt die CMS-Entwurfsdaten. Sie zeigt das erste Titelmotiv der Startseite, bis zu fünf Uhren und drei Artikel in der Sortierung der Website. Entwürfe sind als solche gekennzeichnet. Die Karten öffnen direkt den passenden Editor. Fotos stehen jeweils an der Oberkante, kurze und lange Titel beginnen auf derselben Höhe. Die Karten übernehmen die Preisformatierung und die Kennzeichnung der Modellporträts aus der Boutique.

Die Kopfzeile verwendet Tiefschwarz mit Tapisserie-Relief und die bronzefarbene Wortmarke. Die aktive Seite ist unterstrichen. Bis 1060 px ersetzt ein Auswahlfeld die horizontale Navigation. Liste und Einzelbearbeitung haben dort eigene Ansichten. Bis 760 px stehen zwei Uhren nebeneinander, Artikel untereinander.

- Auf der Startseite wird jeweils ein Titelmotiv mit Desktop- oder Smartphone-Vorschau bearbeitet. Die Themenzeile liegt darunter.
- Boutique und „If you would ask me“ enthalten Suchfelder, Sichtbarkeitsfilter und die Texte der jeweiligen Seite. Bilder, weitere Angaben und Verknüpfungen sind aufklappbar.
- About bündelt Geschichte, Startseitenauszug, Motivation, Auswahl, Kontakt und FAQ. Anfragen zeigt die interne Empfängeradresse und den Versandstatus der aktiven Website.
- Kopf & Fuß enthält Wortmarke, Navigation und Fußzeile. Mediathek und Englisch sind gemeinsame Werkzeuge. Export und Neuladen liegen am Seitenende.
- `app/admin/sections.mjs` legt aktive Textfelder, Listenreihenfolge und Vorschauziele fest. Bei neuen Bereichen die deutsche Bearbeitung und die englische Textauswahl zusammen prüfen. Das Ausblenden historischer Felder darf die gespeicherten Werte nicht löschen.

### Premium-Galerie

Jede Karte reserviert die quadratische Fotofläche im normalen Dokumentfluss. Bildwahl, Zähler und gegebenenfalls die Geschichte stehen darunter. Marke, Kennzeichnung, Merkliste, Modell, Durchmesser und Referenz bleiben im eigenen Inhaltsbereich. Nur echte Angebote erhalten die entsprechende Preisinformation. Die vier Modellporträts sind als solche zu kennzeichnen. Karten wachsen mit ihrem Inhalt und gleichen ihre Höhe innerhalb derselben Reihe an. Keine feste Gesamthöhe und keine verschachtelten Subgrids für die Kartenzeilen einsetzen.

Beim Öffnen der Detailseite das gewählte Bild beibehalten. Ein einzelnes Antippen des Detailfotos öffnet die Großansicht. Die Prüfung umfasst auch 1424 px Fensterbreite, englische Modellnamen und die Rückkehr aus der Großansicht.

Die Breitling Superocean 44 verwendet dieselbe Geschichtenfunktion wie die übrigen Karten. Auf schmalen Bildschirmen öffnet das Buchsymbol unter dem Foto den Text. Der ergänzte Text „Eine Minute in Gelb“ erscheint nur, solange bei diesem Eintrag weder ein eigener Text noch ein Teaser oder ein bestätigter Artikellink vorliegt.

### Kartenraster nach verfügbarer Breite

| Container | Spalten | Abstand |
| --- | ---: | ---: |
| unter 600 px | 1 | 20 px |
| 600 bis unter 936 px | 2 | 20 px |
| 936 bis unter 1560 px | 3 | 24 px |
| ab 1560 px | 4 | 28 px |

`public/folio-layout.mjs` setzt die Maße dynamisch. Die Angaben gelten für die Boutique bei 16 px Grundschrift. Größere Grundschrift reduziert die Zahl der Spalten. Die Liste bleibt einspaltig. Die Geschichte kann ab zwei Spalten und mindestens 240 px Basisbreite neben dem Foto stehen. Die Neuheitenleiste verwendet eigene Schwellen von 620, 900 und 1320 px. Einspaltige Neuheiten verwenden 88 % der verfügbaren Breite.

### Bilder

`public/photo-presentation.mjs` definiert die Vorschauformate. Hero 16 zu 9, mobil 390 zu 450. Karten 1 zu 1, Details und Kabinett 4 zu 3. Journal groß 3,6 zu 1, klein 1,75 zu 1, mobil 350 zu 440. Diese Werte beschreiben die Bildausschnitt-Vorschau. Die sichtbaren Flächen können durch responsive Mindesthöhen abweichen. Die Karte verwendet `cover`. Die mobilen Detailbilder der Modellporträts verwenden `contain` auf Schwarz. Position je Kontext aus `framing`, sonst aus der gespeicherten Ausrichtung oder der Mitte. Originaldateien bleiben unverändert. Varianten nur unter den vorgesehenen IDs und mit korrekten Breiten nutzen.

### Reading Room · Variante A

Für die Journalübersicht und die Einzelartikel gilt der Reading Room. Die Kopfzeile der Website und die Navigation bleiben erhalten. Die Schriftkombination aus Libre Caslon Display und DM Sans steht auf dem hellen Galeriegrund mit Anthrazit für Text und Bronze für Akzente. Den Wortlaut der Überschrift, Dachzeile und Einleitung bestimmt das CMS.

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
4. responsive-shell.css, journal-mosaic.css, auf der Startseite zusätzlich cinematic-hero.css
5. ivory-noir.css, about-tapisserie.css, collection.css
6. Im Journal und in Artikeln zusätzlich reading-room.css
7. safari-edge.css
8. masthead.css für die gemeinsame Navigation, das Tapisserie-Muster und den Platzbedarf im Hero. Für den Menüschalter lädt site-content.js das Modul header-menu.mjs.

Die Besucherseiten verwenden `viewport-fit=cover` und `theme-color` in Tiefschwarz (`#111214`). Bei Unterstützung von `-webkit-touch-callout` und bis einschließlich 760 CSS-Pixeln Breite erhält der Dokumenthintergrund das Tiefschwarz der Fußzeile. Der Hauptbereich bleibt hell. Kopfzeile, Fußzeile und Seitenränder berücksichtigen die sicheren Abstände des Geräts. Bei breiteren Ansichten, auch im Querformat, greift diese zusätzliche CSS-Regel nicht. Die Farbe der nativen Browserleisten kann abweichen.

Ältere Deklarationen wie ein früheres Kartenformat werden später überschrieben. Vor Eingriffen die berechneten Stile der konkreten Komponente prüfen. Der [Regelindex](docs/CSS-INDEX.md) dokumentiert den Export V104. Für die neueren Katalogfarben gelten die aktuellen CSS-Dateien.

## Abnahme vor dem Wechsel der Domain

Die alte und neue Seite mit identischer Sprache, Filterung, Schriftladung, Hero-Folie und Zoomstufe vergleichen. Ansichten mit 320, 390, 768, 1024, 1440 und 1920 px sowie die Rastergrenzen beidseitig prüfen. Tastaturfokus, Touch, 200 % Textzoom, reduzierte Bewegung und erzwungene Farben berücksichtigen. Keine horizontalen Überläufe der Gesamtseite. Gezielte Leisten dürfen scrollen. Diese Matrix ist ein Prüfplan. Ergebnisse des Exports stehen in `docs/EXPORT.md`.
