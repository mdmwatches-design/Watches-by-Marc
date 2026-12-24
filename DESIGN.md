# Watches by Marc · Frankfurter Zeit · Version 136

Die Gestaltung beruht auf einer eigenen Zifferblattzeichnung, der zweizeiligen Wortmarke, zurückhaltenden Bronzeakzenten und hellen Leseflächen. Ein Austausch des Uhrenbestands erfordert keine Änderung der Markenfarben, des Einstiegs oder des Journalumschlags.

## Marke und Schrift

Die Wortmarke ist HTML-Text aus `public/header-brand.mjs` und `public/site-copy.mjs`. Oben steht WATCHES, darunter BY MARC. Die feine Bronzelinie bleibt erhalten. Der leere Zusatz belegt mobil keinen Platz. Die Zeilen bilden gemeinsam einen Link zur Startseite. Die Markenzeichen von IWC, Omega und Rolex liegen unverändert unter `public/brand-logos/`. Das Favicon existiert in SVG und ICO.

| Rolle | Ausführung |
| --- | --- |
| Lauftext, Navigation, Bedienelemente | DM Sans 400, 500, 600 mit Arial und sans-serif als Ersatz |
| Redaktionelle Überschriften | Libre Caslon Display 400, danach Georgia und serif |
| Hervorgehobene Wörter und Signatur | Cormorant Garamond Italic 400 |
| Große Wortmarke | DM Sans 400, 17 px, Zeilenhöhe 1,36, Laufweite 0,262 em, Linie 36 × 1,5 px |
| Mobile Wortmarke bis 760 px | 0,875 rem, Zeilenhöhe 1,36, Laufweite 0,262 em, Linie 30 × 1,5 px |
| Lange Texte | Lesemaß 68 ch als gemeinsamer Wert. About-Fließtext 1,125 rem bei Zeilenhöhe 1,85, bis 600 px 1 rem |
| About und Anfrage-Titel | About clamp(2,5 rem, 5,5 vw, 6 rem), Anfrage clamp(2,5 rem, 5 vw, 5,5 rem), Zeilenhöhe 1,08 |

Die Besucherseiten verwenden lokale WOFF-Dateien aus `public/fonts/`. Die Lizenzen von DM Sans, Libre Caslon Display und Cormorant Garamond liegen jeweils daneben. `public/refinement.css` definiert die fünf Schriftschnitte.

## Farbrollen und Oberflächen

Die Farbrollen stehen in `public/heritage-tokens.css`. Auf Besucherseiten aktiviert `data-wbm-theme="frankfurt"` die Palette, im CMS `:root:has(.cms)`. Beim Wechsel der Sprache bleiben die Farben erhalten.

| Verwendung | Wert |
| --- | --- |
| Kopf- und Fußzeile, Zifferblattgrund | Tiefschwarz #111214 |
| Journalvorschau, About-Intro, Anfrage-Einstieg | Leinen #EAE7DF |
| Kollektion und Leseflächen | Papierweiß #F7F6F2 |
| Schrift auf Schwarz | Elfenbein #F9F6EF |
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

Die helle Bronze erreicht auf Schwarz einen rechnerischen Kontrast von 9,62 zu 1. Die dunkle Bronze erreicht auf Papier 6,30 zu 1 und auf Leinen 5,51 zu 1. Interaktive Zustände zusätzlich durch Linien, Form oder Beschriftung markieren.

Der Kopf der Startseite geht in das Zifferblatt über. Auf den übrigen Seiten behält er das feine Tapisserie-Relief. Das Muster kehrt dezent in der Fußzeile wieder. Für die laufende Seite ist die Florentiner Bronze fest eingestellt. Die Farbwahl war Teil des Entwurfs.

## Aufbau und Interaktionen

- **Flächen** richten sich an gemeinsamen Außenkanten aus. Die Inhaltsbreite von Kopf, Kollektion und Fußbereich ist auf etwa 1.780 px begrenzt. Die Seitenränder und die sicheren Bereiche des Bildschirms bleiben frei.
- **Kopfzeile** mit zentraler Wortmarke, links Kollektion, Journal und Über Marc, rechts die Sprachwahl, Merkliste und Anfrage. Bis 940 px öffnet links das Menü. Die Merkliste bleibt rechts direkt zugänglich.
- **DE/EN** mit 44 × 44 px großen Bedienflächen und Linie unter der aktiven Sprache. Mobil liegen beide Sprachen im Menü.
- **Frankfurter Zeit** zeigt `public/ornaments/frankfurt.webp` mit WM-Monogramm und kleiner Sekunde. Die Canvas-Zeiger in `public/frankfurt-clock.mjs` zeigen `Europe/Berlin` einschließlich Sommerzeit. Klick, Antippen oder Tastatur halten die Uhr an und starten sie mit aktueller Zeit. Bei reduzierter Bewegung beginnt sie angehalten. Bis 790 px steht das Zifferblatt über der Überschrift.
- **Kollektion** startet bei `#uhren` mit der alphabetischen Textliste. „Mit Bildern“ öffnet die Premium-Galerie. Beide verwenden dieselben Uhren, Filter und gespeicherten IDs. Bis 640 px öffnet die erweiterte Filterauswahl in einem Dialog.
- **Produktkarte** verwendet einen randfüllenden quadratischen Bildbereich und eine getrennte Navigationsleiste. Die Galerie hat 44-px-Pfeiltasten. Die porzellanweiße Karte mit feinem silbergrauem Rand hat einen Radius von 10 px und eine Übergangsdauer von 340 ms. Bei ausreichender Breite erstreckt sich die offene Karte über zwei Spalten. Sonst stehen die Informationen untereinander. Die Bildfläche bleibt beim Öffnen unverändert.
- **Produktdetail** zeigt eine Galerie im Format 4 zu 3. Ab 1000 px Breite und 780 px Höhe kann sie mit 24 px Abstand oben stehen bleiben. Bis 800 px gelten die kompakten Regeln. Bildwechsel, Wischgesten, Zoom, Verschieben, Tastatursteuerung und Rückkehr zum Auslöser zusammen prüfen.
- **About-Teaser** auf der Startseite zeigt aus dem ersten Absatz höchstens zwei Sätze mit einem Richtwert von 160 Zeichen. Nach einem vollständigen Satz steht kein zusätzliches Auslassungszeichen. Ist schon der erste Satz zu lang, endet der Auszug an einer Wortgrenze mit „ …“. Der Link „Mehr über Watches by Marc“ führt zu `/about`. Für alle Bildschirmbreiten gilt derselbe Text mit natürlichem Umbruch. Der vollständige CMS-Text bleibt erhalten.
- **Journalvorschau** mit graviertem Umschlag und jüngstem veröffentlichtem Beitrag. Die Titelseite führt zum Reading Room, die Überschrift zum Beitrag. Bei leerem Bestand entfällt die Vorschau.
- **Fußbereich** mit Kontaktzeile und Link zum bestehenden Anfrageformular. Auf der Anfrageseite entfällt die doppelte Aufforderung. Verwaltung, Navigation, Wortmarke und Fußnotentext bleiben erreichbar.
- **Anfragen und Verwaltung** verwenden die bestehenden Formulare, Statusmeldungen, Fotoauswahl und Validierung. Die Adminansicht besitzt ein eigenes Stylesheet in `app/admin/admin.css`. Vorschau, Veröffentlichung und Entwurf bleiben getrennt.

### Verwaltung

Die Übersicht unter `/admin` nutzt die CMS-Entwurfsdaten. Sie zeigt den Einstieg mit Zifferblatt, bis zu fünf Uhren und drei Artikel nach Aktualität. Entwürfe sind als solche gekennzeichnet. Die Karten öffnen direkt den passenden Editor. Fotos stehen jeweils an der Oberkante, kurze und lange Titel beginnen auf derselben Höhe. Die Karten übernehmen die Preisformatierung und die Kennzeichnung der Modellporträts aus der Boutique.

Die Kopfzeile verwendet Tiefschwarz mit Tapisserie-Relief und die bronzefarbene Wortmarke. Die aktive Seite ist unterstrichen. Bis 1060 px ersetzt ein Auswahlfeld die horizontale Navigation. Liste und Einzelbearbeitung haben dort eigene Ansichten. Bis 760 px stehen zwei Uhren nebeneinander, Artikel untereinander.

- „Startseite“ bündelt die Ortsangabe, beide Zeilen des Einstiegstitels, die Kurzbeschreibung und den Linktext. Der Kontaktaufruf steht unter „Kopf & Fuß“. Frühere Folieninhalte und ihre Fotos bleiben gespeichert.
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

`public/photo-presentation.mjs` definiert die Vorschauformate. Karten 1 zu 1, Details und Kabinett 4 zu 3. Journal groß 3,6 zu 1, klein 1,75 zu 1, mobil 350 zu 440. Diese Werte beschreiben die Bildausschnitt-Vorschau. Die sichtbaren Flächen können durch responsive Mindesthöhen abweichen. Die Karte verwendet `cover`. Die mobilen Detailbilder der Modellporträts verwenden `contain` auf Schwarz. Position je Kontext aus `framing`, sonst aus der gespeicherten Ausrichtung oder der Mitte. Originaldateien bleiben unverändert. Varianten nur unter den vorgesehenen IDs und mit korrekten Breiten nutzen.

### Reading Room · Variante A

Für die Journalübersicht und die Einzelartikel gilt der Reading Room. Die Kopfzeile der Website und die Navigation bleiben erhalten. Die Schriftkombination aus Libre Caslon Display und DM Sans steht auf dem hellen Galeriegrund mit Anthrazit für Text und Bronze für Akzente. Den Wortlaut der Überschrift, Dachzeile und Einleitung bestimmt das CMS.

Der neueste Beitrag steht links mit großem Foto und rechts mit Rubrik, Überschrift, Einstieg und Leselink. Der Wechsel erfolgt manuell per Pfeil, Tastatur oder Wischbewegung. Die übrigen Beiträge stehen darunter. Bei aktiver Suche, Themenwahl oder Leseliste erscheinen nur Treffer ohne doppelten Leitartikel. Bei höchstens 730 px Innenbreite steht der Text unter dem Titelbild. Die weiteren Beiträge wechseln bei 950 px auf zwei, bei 510 px auf eine Spalte.

Die Artikelseite verwendet eine zentrierte Überschrift, die Bildvorgaben des CMS und eine Initiale am Textanfang. Lesegröße, Fortschrittsanzeige, Verweise und Beispielkennzeichnung bleiben erhalten. Die Leseliste speichert Artikelkennungen lokal unter `wbm-reading-list-v1` und bleibt von der Merkliste der Uhren getrennt.

Die zusätzliche Datei `reading-room.css` folgt nur auf den Journal- und Artikelrouten nach `collection.css`. Im Browser bei 320, 390, 768, 1024, 1440 und 1920 px sowie mit vergrößerter Schrift prüfen. Besonders auf lange Titel und Rubriken, fehlende Fotos, Bildwechsel, Fokus, Lesezeichen und den Rücksprung zur Suche achten.

### Responsive Listenansicht

Das Verzeichnis zeigt Marke, Modell, Durchmesser, Referenz und Lesezeichen. Reservierte Exemplare erhalten einen zusätzlichen Hinweis. Die Uhrenzeile öffnet die bestehende Produktseite. Die Merkliste bleibt im bisherigen lokalen Browserspeicher.

- Über 860 px Katalogbreite stehen die Angaben nebeneinander.
- Bis 860 px stehen Durchmesser und Referenz unter dem Modell. Die Marke steht links.
- Bis 585 px stehen Marke, Modell und Spezifikationen untereinander. Das Lesezeichen bleibt rechts.
- `view=list` und `view=gallery` steuern die Darstellung. Ohne Vorgabe startet die Liste. `sort=newest` schaltet die alphabetische Standardsortierung auf Aktualität um. Filter, Sprache, Vorschau und Merkliste bleiben beim Wechsel erhalten.

## Kaskade der öffentlichen Seiten

Zuerst `heritage-tokens.css` und der Inline-Stil aus `app/site-template.ts`. Es folgen die Dateien aus `public/` in der vom Server erzeugten Reihenfolge.

1. refinement.css, cms-public.css, collectibles.css, boutique.css, showroom.css
2. journal.css, article.css, heritage.css, cabinet.css, inquiries.css, i18n/language.css
3. catalog-responsive.css, watch-detail.css, midnight-theme.css, editorial-frame.css, editorial-folio.css
4. responsive-shell.css und journal-mosaic.css
5. ivory-noir.css, about-tapisserie.css, collection.css
6. Im Journal und in Artikeln zusätzlich reading-room.css
7. safari-edge.css
8. masthead.css für die Kopfzeile und das mobile Menü
9. frankfurt.css für den gemeinsamen Auftritt, die Startseite, das Verzeichnis und die Fußzeile

Die Besucherseiten verwenden `viewport-fit=cover` und `theme-color` in #111214. Die schmalen WebKit-Randflächen übernehmen die Farbe der Fußzeile. Die native Browserleiste kann davon abweichen.

Ältere Deklarationen wie ein früheres Kartenformat werden später überschrieben. Vor Eingriffen die berechneten Stile der konkreten Komponente prüfen. Der [Regelindex](docs/CSS-INDEX.md) dokumentiert den Export V104. Für die neueren Katalogfarben gelten die aktuellen CSS-Dateien.

## Abnahme vor dem Wechsel der Domain

Die alte und neue Seite mit identischer Sprache, Filterung, Schriftladung, Uhrzeit und Zoomstufe vergleichen. Ansichten mit 320, 390, 768, 1024, 1440 und 1920 px sowie die Rastergrenzen beidseitig prüfen. Tastaturfokus, Touch, 200 % Textzoom, reduzierte Bewegung und erzwungene Farben berücksichtigen. Keine horizontalen Überläufe der Gesamtseite. Gezielte Leisten dürfen scrollen. Diese Matrix ist ein Prüfplan. Ergebnisse des Exports stehen in `docs/EXPORT.md`.
