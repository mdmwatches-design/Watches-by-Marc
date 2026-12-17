# Watches by Marc · Gestaltung der Version 121

Diese Spezifikation dokumentiert den veröffentlichten Stand. Für die exakte Kaskade gelten die mitgelieferten Originaldateien. Frühere Farbstudien, Bildformate und die Varianten in `design-reviews/` sind keine Freigabe zur Neugestaltung. Die im CMS hinterlegten Inhalte und Bildausschnitte gehören zum Erscheinungsbild.

## Marke und Schrift

Die Wortmarke ist HTML-Text aus `public/header-brand.mjs` und `public/site-copy.mjs`. Oben steht WATCHES, darunter BY MARC. Die feine Kupferlinie bleibt erhalten. Der leere Zusatz belegt mobil keinen Platz. Die Zeilen bilden gemeinsam einen Link zur Startseite. Die Markenzeichen von IWC, Omega und Rolex liegen unverändert unter `public/brand-logos/`. Das Favicon existiert in SVG und ICO.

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

| Verwendung | Wert |
| --- | --- |
| Tinte, primäre Aktion und dunkle Flächen | #192A33 |
| Galerie und Seitenhintergrund | #FAFAF8 |
| Seitenkopf und Fußzeile in Quarzgrau | #49433F |
| About-Einstieg in Midnight Ink | #192A33 |
| About-Überschrift und Unterzeile, Kupferakzente, kleine Einleitung | #FAFAF8, #D8AD94, #D2DADD |
| Helle Karte | #FFFFFF |
| Katalog und Neuheiten | #E9ECEB Mineralgrau |
| Uhrenkarte, Galerieleiste, Geschichte, Such- und Filterfläche | #FCFCFA Porzellanweiß |
| Katalogtitel und Modell, sekundäre Texte, Trennlinien | #252B2D Graphit, #596366 Schiefergrau, #D4D9D8 Silbergrau |
| Fotohintergrund und große Bilderansicht | #101D24 |
| Kupfer, Akzent auf hell, Akzent auf dunkel | #926249, #7D503A, #D8AD94 |
| Sekundärtext, Trennlinie, Eingaberand | #4F5C63, #D2D7D8, #738087 |
| Wortmarke oben, Navigation und Hinweis | #FAFAF8 |
| Aktiver Strich, Linie unter der Wortmarke, Schriftzug im Footer | #D8AD94 |
| Reserviert, Warnung, Fehler, Erfolg | #7D503A, #765321, #9B3038, #28604D |

Kupfer #926249 markiert den aktiven Bildpunkt und die geöffnete Karte. Der mobile Filterdialog verwendet dieselben hellen Farbrollen wie die Suche. Schaltflächen auf den Fotos bleiben dunkel mit heller Schrift und zweifarbigem Tastaturfokus.

Die vollständigen Rollen einschließlich Fokus, Hover, Auswahl, deaktivierter Elemente und Statusflächen stehen in `public/heritage-tokens.css`. Kopf- und Fußzeile verwenden Quarzgrau. Die Kopfzeile verwendet die transparente Tapisserie aus `public/ornaments/micro-quartz.svg` mit 65 % Deckkraft und einem von links nach rechts ansteigenden Verlauf. Bis einschließlich 760 px sinkt die Deckkraft auf 46,8 %. Die aktive Sprache steht in Quarzgrau auf hellem Grund. Die Fußzeile bleibt einfarbig und verwendet einen hellen Tastaturfokus. Nur der Einstieg von /about verwendet `public/ornaments/micro-ink.svg`. Das Muster verwendet dieselben vier Reliefzellen pro 42 px Kantenlänge. Die About-Variante hat blaugraue Lichtkanten und tiefere Schatten. Ihre Deckkraft beträgt vor dem Verlauf 0,94 und bis einschließlich 760 px Breite 0,84. Das Relief läuft zur Schrift hin aus und ist rechts, mobil rechts unten, am deutlichsten sichtbar. „Watches“ und „Marc“ erscheinen in hellem Kupfer. Die kleine Einleitung liegt über der weichen Hintergrundfläche der Hauptüberschrift. Im Modus erzwungener Farben entfällt die Dekoration. Der dunkle Footer verwendet die helle Kupferakzentfarbe.

## Aufbau und Interaktionen

- **Flächen** laufen über die verfügbare Breite. Die gemeinsame Randvariable beträgt `clamp(20px,4%,96px)`. Der redaktionelle Abschnittsabstand beträgt `clamp(40px,6vw,104px)`. Komponenten können lokal abweichen. Die Breite des Inhaltscontainers entscheidet über die Anzahl der Uhrenkarten.
- **Header** zeigt bis einschließlich 760 px oben links die Wortmarke und rechts die Sprachauswahl. Vier direkte Links stehen darunter in einer horizontalen Reihe. Bei vergrößertem Text kann die Reihe scrollen. Rasterabstand 4 × 12 px, Innenabstand 10 px oben und 16 px seitlich. Die kompakte About-Beschriftung und 44-px-Bedienflächen beibehalten.
- **Hero** zeigt bis zu drei Motive. Bildpositionen, Überschriften und Handlungsziele stammen aus dem CMS. Der Bildwechsel erfolgt manuell. Ein Tipp auf eine Linie wählt das zugehörige Motiv aus. Die aktive Linie schaltet zum nächsten Bild, vom letzten zurück zum ersten. Wischen und die Pfeiltasten bei fokussierter Steuerung sind ebenfalls möglich. Bei nur einem Motiv entfällt die Steuerung. Die transparente Bedienfläche sitzt 18 px vom rechten und 13 px vom unteren Rand entfernt. Pro Bild hat sie eine 27 × 44 px große Taste mit einer 19 px langen Linie und 8 px sichtbarem Abstand zur nächsten Linie. Die Grundlinien sind 1 px stark, #FAFAF8 bei 39 % Deckkraft. Die aktive Linie ist 2,5 px stark, #D8AD94 bei 72 % Deckkraft. Die Bildhöhe hat als Minimum `clamp(400px,33vw,640px)`, bis 760 px `clamp(440px,115vw,680px)`. Textverlauf und Steuerelemente liegen über dem Bild.
- **Katalog** ist auf der Startseite bei `#uhren` eingebunden. Filter, aktive Auswahlen, Zurücksetzen, Sortierung und URL-Zustand bilden eine Einheit. Bis 640 px wechselt das Filterformular in einen Dialog. Die Markenleiste verwendet natives horizontales Scrollen.
- **Produktkarte** verwendet einen randfüllenden quadratischen Bildbereich und eine getrennte Navigationsleiste. Die Galerie hat 44-px-Pfeiltasten. Die porzellanweiße Karte mit feinem silbergrauem Rand hat einen Radius von 10 px und eine Übergangsdauer von 340 ms. Bei ausreichender Breite erstreckt sich die offene Karte über zwei Spalten. Sonst stehen die Informationen untereinander. Die Bildfläche bleibt beim Öffnen unverändert.
- **Produktdetail** zeigt eine Galerie im Format 4 zu 3. Ab 1000 px Breite und 780 px Höhe kann sie mit 24 px Abstand oben stehen bleiben. Bis 800 px gelten die kompakten Regeln. Bildwechsel, Wischgesten, Zoom, Verschieben, Tastatursteuerung und Rückkehr zum Auslöser zusammen prüfen.
- **About-Teaser** auf der Startseite zeigt aus dem ersten Absatz höchstens zwei Sätze mit einem Richtwert von 160 Zeichen. Nach einem vollständigen Satz steht kein zusätzliches Auslassungszeichen. Ist schon der erste Satz zu lang, endet der Auszug an einer Wortgrenze mit „ …“. Der Link „Mehr über Watches by Marc“ führt zu `/about`. Für alle Bildschirmbreiten gilt derselbe Text mit natürlichem Umbruch. Der vollständige CMS-Text bleibt erhalten.
- **Journal und About** verwenden die Überlagerungen aus ivory-noir.css. Die Regeln des Reading Room für das Journal stehen weiter unten. Das große About-Intro und die FAQ-Aufklappfelder behalten ihre Abstände. Einzelartikel haben eigene Metadaten und Links. Das Journal-Mosaik bleibt als Modul erhalten. Die Startseitenantwort von Version 104 entfernt die frühere Journal-Sektion.
- **Anfragen und Verwaltung** verwenden die bestehenden Formulare, Statusmeldungen, Fotoauswahl und Validierung. Die Adminansicht besitzt ein eigenes Stylesheet in `app/admin/admin.css`. Vorschau, Veröffentlichung und Entwurf bleiben getrennt.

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

Für die Journalübersicht und die Einzelartikel gilt der Reading Room. Die Kopfzeile der Website und die Navigation bleiben erhalten. Die Schriftkombination aus Libre Caslon Display und DM Sans steht auf dem hellen Galeriegrund mit Midnight Ink für Text und Kupfer für Akzente. Den Wortlaut der Überschrift, Dachzeile und Einleitung bestimmt das CMS.

Der neueste Beitrag steht links mit großem Foto und rechts mit Rubrik, Überschrift, Einstieg und Leselink. Der Wechsel erfolgt manuell per Pfeil, Tastatur oder Wischbewegung. Die übrigen Beiträge stehen darunter. Bei aktiver Suche, Themenwahl oder Leseliste erscheinen nur Treffer ohne doppelten Leitartikel. Bei höchstens 730 px Innenbreite steht der Text unter dem Titelbild. Die weiteren Beiträge wechseln bei 950 px auf zwei, bei 510 px auf eine Spalte.

Die Artikelseite verwendet eine zentrierte Überschrift, die Bildvorgaben des CMS und eine Initiale am Textanfang. Lesegröße, Fortschrittsanzeige, Verweise und Beispielkennzeichnung bleiben erhalten. Die Leseliste speichert Artikelkennungen lokal unter `wbm-reading-list-v1` und bleibt von der Merkliste der Uhren getrennt.

Die zusätzliche Datei `reading-room.css` folgt nur auf den Journal- und Artikelrouten nach `collection.css`. Im Browser bei 320, 390, 768, 1024, 1440 und 1920 px sowie mit vergrößerter Schrift prüfen. Besonders auf lange Titel und Rubriken, fehlende Fotos, Bildwechsel, Fokus, Lesezeichen und den Rücksprung zur Suche achten.

## Kaskade der öffentlichen Seiten

Zuerst `heritage-tokens.css` und der Inline-Stil aus `app/site-template.ts`. Es folgen die Dateien aus `public/` in der vom Server erzeugten Reihenfolge.

1. refinement.css, cms-public.css, collectibles.css, boutique.css, showroom.css
2. journal.css, article.css, heritage.css, cabinet.css, inquiries.css, i18n/language.css
3. catalog-responsive.css, watch-detail.css, midnight-theme.css, editorial-frame.css, editorial-folio.css
4. responsive-shell.css, journal-mosaic.css, auf der Startseite zusätzlich cinematic-hero.css
5. ivory-noir.css, about-tapisserie.css, collection.css

Ältere Deklarationen wie ein früheres Kartenformat werden später überschrieben. Vor Eingriffen die berechneten Stile der konkreten Komponente prüfen. Der [Regelindex](docs/CSS-INDEX.md) dokumentiert den Export V104. Für die neueren Katalogfarben gelten die aktuellen CSS-Dateien.

## Abnahme vor dem Wechsel der Domain

Die alte und neue Seite mit identischer Sprache, Filterung, Schriftladung, Hero-Folie und Zoomstufe vergleichen. Ansichten mit 320, 390, 768, 1024, 1440 und 1920 px sowie die Rastergrenzen beidseitig prüfen. Tastaturfokus, Touch, 200 % Textzoom, reduzierte Bewegung und erzwungene Farben berücksichtigen. Keine horizontalen Überläufe der Gesamtseite. Gezielte Leisten dürfen scrollen. Diese Matrix ist ein Prüfplan. Ergebnisse des Exports stehen in `docs/EXPORT.md`.
