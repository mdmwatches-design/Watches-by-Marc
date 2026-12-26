# Watches by Marc · Gestaltung der Version 145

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
| Kopfzeile, Fußzeile und Journaltitel | Tiefschwarz #111214 |
| Unterzeile auf Tiefschwarz | #E7E6DB |
| Schrift auf Schwarz | Elfenbein #F9F6EF |
| About-Seitenkopf, Anfrage-Einstieg und Auswahlflächen | Mineralgrau #E7E9E8 |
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

### Guilloché „Horizont“

Die Gravur erscheint ausschließlich hinter der Überschrift des Journals. Der Bogen kommt ausschließlich von oben. Je Ring folgen 64 gewölbte Facetten aufeinander. Benachbarte Ringe sind um eine halbe Facette versetzt. Der Mittelpunkt liegt bei 49 % der Breite und 24 % der Höhe über dem oberen Rand. Die Mustergröße beträgt 87 %, die Deckkraft maximal 57,6 %, die Weichheit 59 %. Der Bogen läuft über 64 % der Höhe aus, bis 790 px Abschnittsbreite über rund 55 %.

`public/guilloche.mjs` zeichnet das Relief in kurzen Schritten auf ein dekoratives Canvas. Es berücksichtigt die Größe des Abschnitts und nimmt die Helligkeit ab der ersten Textzeile weiter zurück. Beim Wechsel der Breite wird neu gezeichnet. Die Gravur bleibt statisch. Der Text behält seinen Platz, auch wenn Canvas nicht verfügbar ist.

### Mikro-Tapisserie

Die nahtlose Kachel misst 42 × 42 px und enthält 4 × 4 erhabene Quadrate. Die Fläche bleibt links ruhig und erhält nach rechts mehr Struktur.

| Einsatz | SVG unter `public/ornaments/` | Deckkraft | Bis 760 px |
| --- | --- | ---: | ---: |
| Kopfzeile | micro-quartz.svg | 20 % | 14,4 % |
| Fußzeile | micro-quartz.svg | 28 % | 28 % |
| About-Seitenkopf, Verlauf ab 40 % der Breite | micro-stone.svg | 51 % | 26 % |

Beide Muster liegen hinter dem Inhalt. Sie nehmen keine Klicks an und verschwinden bei erzwungenen Farben. Die CSS-Versionskennungen und Einbindungen geänderter Module in `app/site-response.ts` und `public/site-content.js` gemeinsam aktualisieren.

## Aufbau und Interaktionen

- **Flächen** laufen über die verfügbare Breite. Die gemeinsame Randvariable beträgt `clamp(20px,4%,96px)`. Der redaktionelle Abschnittsabstand beträgt `clamp(40px,6vw,104px)`. Komponenten können lokal abweichen. Die Breite des Inhaltscontainers entscheidet über die Anzahl der Uhrenkarten.
- **Header** in Tiefschwarz mit dezenter Tapisserie und zweizeiliger Wortmarke. Auf allen Besucherseiten durchgehend über die volle verfügbare Breite im normalen Seitenfluss, ohne Außenabstand, Rahmen, Eckenradius oder Schatten. Auf der Startseite folgt direkt der Einstieg in die Boutique. Die Mindesthöhe beträgt 96 px, bis 940 px Breite 82 px und bis 760 px Breite 72 px. Der obere sichere Bildschirmrand kommt hinzu. Sichere seitliche Bildschirmränder werden in den Innenabständen berücksichtigt. Das geöffnete mobile Menü führt die schwarze Fläche über die volle Breite fort. Kein Suchfeld im Header. Suche und Filter bleiben in der Boutique. Die Hauptnavigation sitzt am Desktop mittig, die Anfrage rechts mit Platinkontur. Bis 940 px öffnet die Menütaste die vier Links. Escape, Fokuswechsel aus dem Header und Tippen außerhalb schließen die Liste. Ohne JavaScript bleiben die Links sichtbar.
- **DE/EN** verwendet eine platinfarbene Linie unter der aktiven Sprache. Die Bedienflächen messen mindestens 44 × 44 px. Bis 650 px Breite erscheint nur das aktuelle Kürzel, ein Tipp wechselt die Sprache. Die Ziele der Sprachlinks müssen von der allgemeinen Sprachanpassung ausgenommen bleiben. Pfad, Suchparameter und Sprungmarke erhalten.
- **Einstieg** mit einer einzigen sichtbaren Hauptüberschrift aus `boutiqueTitle` und bis zu drei Hinweisen. Die Themenzeile bricht bei Bedarf um. Bis 65 rem steht sie unter der Überschrift, bis 48 rem stehen die Hinweise untereinander. Die Listenansicht richtet den Einstieg an der begrenzten Inhaltsbreite der Liste aus. Der Server liefert diese Texte bereits im HTML. Die früheren Hero-Motive und ihre Bedienelemente entfallen auch in der Vorschau. Die Originaldaten bleiben im CMS erhalten.
- **Katalog** ist auf der Startseite bei `#uhren` eingebunden. Filter, aktive Auswahlen, Zurücksetzen, Sortierung und URL-Zustand bilden eine Einheit. Bis 640 px wechselt das Filterformular in einen Dialog. Die Markenleiste verwendet natives horizontales Scrollen.
- **Produktkarte** verwendet einen randfüllenden quadratischen Bildbereich und eine getrennte Navigationsleiste. Die Galerie hat 44-px-Pfeiltasten. Die porzellanweiße Karte mit feinem silbergrauem Rand hat einen Radius von 10 px und eine Übergangsdauer von 340 ms. Bei ausreichender Breite erstreckt sich die offene Karte über zwei Spalten. Sonst stehen die Informationen untereinander. Die Bildfläche bleibt beim Öffnen unverändert.
- **Produktdetail** zeigt eine Galerie im Format 4 zu 3. Ab 1000 px Breite und 780 px Höhe kann sie mit 24 px Abstand oben stehen bleiben. Bis 800 px gelten die kompakten Regeln. Bildwechsel, Wischgesten, Zoom, Verschieben, Tastatursteuerung und Rückkehr zum Auslöser zusammen prüfen.
- **Abschluss der Startseite** Nach der Boutique mit dem Angebotshinweis folgt direkt die Fußzeile mit Mikro-Tapisserie. Im Menü bleiben About und Journal erreichbar. Der vollständige Text von Marc steht auf der About-Seite.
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

### Premium-Galerie

Jede Karte reserviert die quadratische Fotofläche im normalen Dokumentfluss. Bildwahl, Zähler und gegebenenfalls die Geschichte stehen darunter. Marke, Status (nur bestätigter Zustand), Merkliste, Modell, Durchmesser, Referenz und Preis liegen im eigenen Inhaltsbereich. Alle Uhren zeigen einen Betrag oder „Preis auf Anfrage“. Kein automatischer Beispiel- oder Modellporträt-Hinweis in der Besucheransicht; die Bestätigung eigener Angebote und historische Bildquellen sind intern. Preis und Anfrage stehen auf Detailseiten vor Geschichte und technischen Daten.

**Premium Luxury UI – Textbereich (Version 145):** Desktop bei 16 px Grundschrift: DM Sans Marke 13 px/600, Status 11 px/400, Libre Caslon Display Modell 24–26 px/400, DM Sans Spezifikationen 13 px/400, Preis 22–23 px/500. Farbrollen und Bildgestaltung bleiben unverändert. 20–22 px Innenabstand, 16 px Abstand nach dem Kopf, 8 px vor den Spezifikationen, mindestens 16 px vor dem Preis. Flexbox mit `margin-top:auto` verankert den Preis unten. Geschlossene Galeriekarten erhalten gleich hohe, inhaltsabhängige Rasterzeilen; keine feste Gesamthöhe oder Subgrid. Lange Namen und Referenzen umbrechen ohne Abschneiden. Der Ansagetext erhält dieselbe Preisformatierung.

Bis 640 px: 14 px Außenrand, 10 px Lücke, quadratische Fotos, 7 px Radius, 19 px Modell, 12 px Metadaten, 15 px Preis/600 mit mindestens 12 px Abstand darüber, 10 px seitlicher Textinnenabstand. Der reduzierte mobile Galeriestatus bleibt ausgeblendet. Die Navigationsleiste ist 30 px hoch, 4 px zentrierte Punkte, Pfeile und Buchsymbol; Wischen und zugängliche numerische Beschriftung bleiben. Keine untere Trennlinie an der mobilen Bildnavigation. Bei sehr schmalen Breiten oder vergrößerter Grundschrift darf das Raster auf eine Spalte wechseln.

Beim Öffnen der Detailseite das gewählte Bild beibehalten. Ein einzelnes Antippen des Detailfotos öffnet die Großansicht. Die Prüfung umfasst auch 1424 px Fensterbreite, englische Modellnamen und die Rückkehr aus der Großansicht.

Die Breitling Superocean 44 verwendet dieselbe Geschichtenfunktion wie die übrigen Karten. Auf schmalen Bildschirmen öffnet das Buchsymbol unter dem Foto den Text. Der ergänzte Text „Eine Minute in Gelb“ erscheint nur, solange bei diesem Eintrag weder ein eigener Text noch ein Teaser oder ein bestätigter Artikellink vorliegt.

### Kartenraster nach verfügbarer Breite

| Container | Spalten | Abstand |
| --- | ---: | ---: |
| unter 600 px | 1 | 20 px |
| 600 bis unter 936 px | 2 | 20 px |
| 936 bis unter 1560 px | 3 | 24 px |
| ab 1560 px | 4 | 28 px |

Bis einschließlich 640 px Fensterbreite gilt stattdessen das kompakte mobile Raster: ab 320 px verfügbarer, schriftgrößenbereinigter Inhaltsbreite zwei Spalten, darunter eine. `public/folio-layout.mjs` setzt die Maße dynamisch. Die Angaben gelten für die Boutique bei 16 px Grundschrift. Größere Grundschrift reduziert die Zahl der Spalten. Die Liste bleibt einspaltig. Die Geschichte kann ab zwei Spalten und mindestens 240 px Basisbreite neben dem Foto stehen. Die Neuheitenleiste verwendet eigene Schwellen von 620, 900 und 1320 px. Einspaltige Neuheiten verwenden 88 % der verfügbaren Breite.

### Bilder

`public/photo-presentation.mjs` definiert die Vorschauformate. Karten 1 zu 1, Details und Kabinett 4 zu 3. Journal groß 3,6 zu 1, klein 1,75 zu 1, mobil 350 zu 440. Diese Werte beschreiben die Bildausschnitt-Vorschau. Die sichtbaren Flächen können durch responsive Mindesthöhen abweichen. Die Karte verwendet `cover`. Die mobilen Detailbilder der Modellporträts verwenden `contain` auf Schwarz. Position je Kontext aus `framing`, sonst aus der gespeicherten Ausrichtung oder der Mitte. Originaldateien bleiben unverändert. Varianten nur unter den vorgesehenen IDs und mit korrekten Breiten nutzen.

### Reading Room · Variante A

Die Journalübersicht beginnt unter der Navigation mit der Überschrift und Einleitung auf Tiefschwarz mit Guilloché. Die Akzentwörter erscheinen in Platin. Darunter folgen auf Papierweiß die Zeile mit Rubrik, Suche und Leseliste sowie die Beiträge. Der Lesebereich und Einzelartikel verwenden Anthrazit und Graphit. Das CMS bestimmt den Wortlaut. Die Textstile in Libre Caslon Display und DM Sans bleiben erhalten.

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
8. masthead.css für die gemeinsame Navigation und die Tapisserie im Header. Für den Menüschalter lädt site-content.js das Modul header-menu.mjs.

Die Besucherseiten verwenden `viewport-fit=cover` und `theme-color` in Tiefschwarz (`#111214`). Bei Unterstützung von `-webkit-touch-callout` und bis einschließlich 760 CSS-Pixeln Breite erhält der Dokumenthintergrund das Tiefschwarz der Fußzeile. Der Hauptbereich bleibt hell. Kopfzeile, Fußzeile und Seitenränder berücksichtigen die sicheren Abstände des Geräts. Bei breiteren Ansichten, auch im Querformat, greift diese zusätzliche CSS-Regel nicht. Die Farbe der nativen Browserleisten kann abweichen.

Ältere Deklarationen wie ein früheres Kartenformat werden später überschrieben. Vor Eingriffen die berechneten Stile der konkreten Komponente prüfen. Der [Regelindex](docs/CSS-INDEX.md) dokumentiert den Export V104. Für die neueren Katalogfarben gelten die aktuellen CSS-Dateien.

## Abnahme vor dem Wechsel der Domain

Die alte und neue Seite mit identischer Sprache, Filterung, Schriftladung, Katalogansicht und Zoomstufe vergleichen. Ansichten mit 320, 390, 768, 1024, 1440 und 1920 px sowie die Rastergrenzen beidseitig prüfen. Tastaturfokus, Touch, 200 % Textzoom, reduzierte Bewegung und erzwungene Farben berücksichtigen. Keine horizontalen Überläufe der Gesamtseite. Gezielte Leisten dürfen scrollen. Diese Matrix ist ein Prüfplan. Ergebnisse des Exports stehen in `docs/EXPORT.md`.
