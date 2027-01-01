# Entwicklung von Watches by Marc

## 1. Januar 2027 · Version 172 · Mobile Dachzeilen

Sites-Commit `e08f50245834bd81487f36c9ca007eb1034bd140` privat aktiviert. Kürzere Kontaktzeilen, mobile Laufweite, englischer Kupferakzent und korrigierte Ausgabe von Raymond Weil. 180 Einzeltests, Typprüfung, Build und zehn DE/EN-Routen erfolgreich. CMS-Vorschautest Zeile 32 weiterhin offen. Mobile Breiten rechnerisch geprüft.

## 1. Januar 2027 · Version 171 · Mobile Boutique

Sites-Commit `167e3666bb81747eacc6563edcbd75a496d648e5` privat aktiviert. Die alte Ausblendregel gilt nur noch für die frühere Leiste. Titel und Untertitel erhalten die volle verfügbare Breite. 180 Einzeltests, Typprüfung, Build und sechs DE/EN-Routen erfolgreich. CMS-Test Zeile 32 weiterhin offen, keine visuelle Prüfung in Safari.

## 1. Januar 2027 · Version 170 · About und Kontakt

Sites-Commit `ddf0f908f6846efb5a98501b980286bc1d0d0d60` privat aktiviert. Papierweißer Rahmen und Grande Tapisserie im Schräglicht auf Startseite und About. 179 Einzeltests, Typprüfung, Build und sechs lokale Routenprüfungen in DE und EN erfolgreich. CMS-Integration scheitert in Zeile 32 am erwarteten Entwurfstitel. Visuelle Browserprüfung offen.

## 1. Januar 2027 · Version 169 · About

- Sites-Commit `c045dba65c04f9e25f3feb9de0ae43b4562782de` privat aktiviert. Die Geschichte mit Fließtext in der rechten Spalte oberhalb 900 px. 179 Node-Tests, Typprüfung und Produktionsbuild erfolgreich. Browser- und CMS-Integrationstest nicht ausgeführt.

## 1. Januar 2027 · Version 168 · Frosted Boutique

- Sites-Commit `bd9e824eccd7eab9308a980924f359231564cf7a` privat aktiviert. Boutique-Kopf und Serviceleiste aus dem Studio. Körnungsdaten bei 390, 820 und 1440 px identisch. 179 Node-Tests, Typprüfung und Produktionsbuild erfolgreich. Browser- und CMS-Integrationstest nicht ausgeführt.

## 1. Januar 2027 · Version 167 · Kupferakzente

- Sites-Commit `469dfa90c92ddf0af33a2faa03f70e6a9ee25c20` privat aktiviert. Wortakzente, Logo-Linie und ausgewählte Interaktionen. 179 Tests, Typprüfung und Produktionsbuild erfolgreich, visuelle Browserprüfung offen.

## 1. Januar 2027 · Version 166 · Mehr entdecken

- Sites-Commit `9335f4e447f309a6f2de4e778ac96a3154326481` privat aktiviert. Chrono24 und Instagram mit editierbaren Zieladressen und Zustand ohne Link. 178 Tests, Typprüfung und Produktionsbuild erfolgreich, visuelle Browserprüfung offen.

## 1. Januar 2027 · Version 165 · Desktop-Ausrichtung

- Sites-Commit `940f19d31f9fdf29156e30ed891246ccf1e488e8` privat aktiviert. Landingpage ab 1367 px mit einheitlichen Außenabständen und bündiger Serviceleiste. 177 Tests und Produktionsbuild erfolgreich, visuelle Browserprüfung offen.

## 1. Januar 2027 · Version 164 · Landingpage

- Sites-Commit `d91421b20833143e9de1e2df2b576814a57a5a3d` privat aktiviert. Startseite mit Uhrwerk, Neuankömmlingen, Journal und About/Kontakt. Boutique unter /boutique, alte #uhren-Links unterstützt.
- 177 Node-Tests bestanden, TypeScript und Produktionsbuild erfolgreich. Keine visuelle Browserprüfung. Keine Änderung der CMS-Daten. Profiladressen fehlen.

## 28. Dezember 2026 · Version 163 · Journal-Artikelstandard und Bildrechte

- Einheitliche responsive Typografie, eine natürliche Titelbildfläche, Inhaltsverzeichnis für lange Artikel, Markdown-Überschriften und kursiver Einstieg korrekt formatiert; Dropcap nur für Essays. Keine zusätzlichen Artikelbilder.
- Freigabe und Quellenangaben im CMS je erstem Bild; ungeprüfte Bilder bleiben intern, eigene geometrische Ersatzmotive werden bei fehlender Freigabe in allen Artikelansichten und SEO eingesetzt. Originaltexte, Bilder im CMS und Produktdaten unverändert.
- 175 Einzeltests, TypeScript, Produktionsbuild und 380 Integrationsprüfungen erfolgreich. Privater Deploy und Desktop-Sichtprüfung des Einsteigerguides bestätigt. Site-Quellcommit `8cc12749fe86d08e1cd21147fcb5cb89b2875bfa`.

## 27. Dezember 2026 · Version 162 · Headerstudio Screenshot-Feinschliff

- Rubriken mit feiner Linie, Boutique-Hinweise mit drei filigranen Symbolen, Journal-Begleittext und Abschnittsüberschriften, About-Rubrik und gestapelte erste Geschichte entsprechend den drei Screenshots ergänzt. Vollständige Artikel und About-Texte, Produktdaten und globale Kopf-/Fußzeile erhalten. Die bekannten alten Rubriktexte werden ohne Datenbankänderung durch die freigegebenen neuen Texte ersetzt; weitere CMS-Änderungen bleiben möglich.
- 173 Modultests, TypeScript, Produktionsbuild und 380 CMS-Integrationsprüfungen bestanden. Drei Einstiege in Desktop-Chrome visuell geprüft; fünf Produktkarten in Deutsch und Englisch vorhanden. Keine physische Smartphone-/Tablet- oder Safari-Prüfung.
- Privat aktivierter Sites-Quellstand `5ddde0b4033aa4073c0a9c41b73040a2c51553b3`.

## 27. Dezember 2026 · Version 161 · Headerstudio Feinschliff

- Layoutwerte aus der bereitgestellten JSON-Datei umgesetzt: 5 % Seitenränder, 13/16/19 px vertikale Abstände, unveränderte Mindesthöhen, About gestapelt auf allen Geräten, Journal gestapelt auf Smartphone und Tablet.
- Originale Muster-Deckkräfte 58/27/35 % und weiche kontrastschützende Schleier 72/45/54 %. Bestehende Texte, globale Kopf- und Fußzeile, Produktkarten und CMS bleiben unverändert. Die Beispieltexte in der JSON wurden nicht ins CMS übernommen.
- 172 Einzeltests einschließlich Kontrastprüfung, Typprüfung, Produktionsbuild und 380 CMS-Integrationsprüfungen erfolgreich. Sites-Quellstand `7dde6627f7dfc55dd18aaa2fe1afba9f534b75ee`.

## 27. Dezember 2026 · Version 160 · Ruhiger Rahmen

- Tapisserie-Relief ausschließlich aus der gemeinsamen Besucher-Kopf- und Fußzeile entfernt. Beide bleiben tiefschwarz (#111214); die drei Headerstudio-Seiteneinstiege, Wortmarke, Navigation, Produktkarten und CMS bleiben unverändert.
- 171 Einzeltests, Typprüfung, Produktionsbuild und 380 CMS-Integrationsprüfungen erfolgreich. Sites-Quellstand `558e4cc3b1ddae30c546a7d90376e4fe673bb2dc`.

## 27. Dezember 2026 · Version 159 · Headerstudio

- Drei neue Seiteneinstiege: Boutique in Elfenbein mit Leinen, Journal in Anthrazit mit Horizontalschliff, About in Tiefschwarz mit Tapisserie.
- Dezenter als die Studio-Vorgabe; responsive Mindesthöhen, flexible Texthöhen, statische lokale Texturen ohne Canvas-Laufzeit. Globaler Header, Footer, Produktkarten, Produktseiten und CMS unverändert.
- 171 Einzeltests, TypeScript, Build und 380 CMS-Integrationstests erfolgreich; privat aktivierter Quellstand `986bf420b7cc7afa7ab38f617676fa4cde2911d1`.

## 27. Dezember 2026 · Version 158 · Hover-Pfeile in der Boutique

- Die Pfeile der Produktkarten erscheinen nur bei Hover der jeweiligen Karte oder sichtbarem Tastaturfokus. Nach dem Bildwechsel und Verlassen der Karte verschwinden sie; Touch/Swipe, Linienpagination, übrige Kartenfunktionen, Listen- und Detailansichten bleiben unverändert.
- 171 Modultests, 368 CMS-Integrationsprüfungen, Typprüfung und Produktionsbuild bestanden. Live-Chrome bei 1363 × 936 CSS-Pixeln: DE Breitling, Omega, IWC mit Hover/Wechsel und verborgenem Ruhezustand; EN Breitling Hover und Tastaturfokus; übrige Karten im Ruhezustand ohne Pfeile. Kein separater physischer Geräte- oder Safari-Test.
- Privat aktivierte Sites-Version 158; Quellstand `adbd4513e2ce6934177743c3b85b8767a5a87ed5`.

## 27. Dezember 2026 · Version 157 · Linksbündiger Galerieabschluss

- Bei gerader Gesamtanzahl der Produktfotos (Leitbild plus ungerade Anzahl weiterer Fotos) steht das letzte einzelne Detailfoto auf PC und Tablet linksbündig in der ersten Rasterspalte. Die übrigen Bildabstände, 4:5-Formate, Smartphone-Reihe und Interaktionen bleiben unverändert.
- 170 Modultests, 368 CMS-Integrationsprüfungen, Typprüfung und Produktionsbuild bestanden. Live-Chrome bei 1363 × 936 CSS-Pixeln: Breitling mit vier Bildern, Detailraster 284 × 355 px, letzte Kachel pixelgenau linksbündig; visuell bestätigt. Keine physischen Geräte oder separater Tablet-Browser-Test.
- Privat aktivierte Sites-Version 157; Quellstand `de5b0dd0c4ff6fd11da9b1c8c8efc408d8a0e2f3`.

## 27. Dezember 2026 · Version 156 · Editorial Desktop-Galerie und Hover

- Desktop-Produktseiten übernehmen das Tablet-Bildraster: 4:5-Leitbild, übrige Fotos zweispaltig darunter, Produktinformationen rechts. Smartphone-Galerie bleibt unverändert.
- Pfeile am Hauptbild und in der Vollbildgalerie erscheinen bei Maus-Hover oder sichtbarem Tastaturfokus; kein dauerhaftes Einblenden nach Mausklick. Einheitliche Ebenen und 180-ms-Animation.
- Prüfungen: 170 Modultests, 368 CMS-Integrationsprüfungen, Typecheck, Produktionsbuild; lokale DOM-/Routing-Prüfungen DE/EN. Live-Chrome bei 1363 × 936 CSS-Pixeln: alle fünf Bilder, Hover ein/aus, zyklischer Wechsel, Detailraster und direktes Öffnen des fünften Bildes sowie Rückkehr geprüft. Keine physischen Geräte getestet.
- Privat aktivierte Sites-Version 156; Quellstand `258cb2d8f9af1f67b397409412c65c1f2bbe0400`.

## 26. Dezember 2026 · Version 155 · Klassische Smartphone-Galerie

Unterhalb des 4:5-Leitbilds und vor den Produktinformationen steht eine kompakte, mittige Reihe aller 4:5-Vorschaubilder (5 px Abstand, mindestens 44 px Bedienfläche, maximal 76 px Breite). Die aktive Auswahl ist dezent unterstrichen; Antippen wechselt das Hauptbild, Swipe und Originalansicht bleiben erhalten. Der Bildzähler ist nur assistiv sichtbar. Bei mehr Bildern ist die Leiste horizontal scrollbar. Tablet und Desktop bleiben unverändert, ebenso Produktdaten, Medien, CMS und Zugriffsrechte.

168 Modultests, 368 CMS-Integrationsprüfungen, Typprüfung, Build und lokale DOM-/Routing-Prüfungen beider Sprachen bestanden. Live: Daytona bei 320, 390, 430, 844 × 390, 820 × 1180 und 1440 × 900 ohne horizontale Überbreite; Breitling mit vier Bildern, Bildwechsel und Vollbild (3/5), englische Galerie-Beschriftung geprüft. Kein physisches iPhone/Safari getestet.

Privat aktiviert mit Sites-Commit `d8fb61f737b2f9accac63dc093f34a4578be6dc3`. GitHub-Abgleich auf Basis `f1023700dc50b2a9e8447e735fb29fc7612b1999`.

## 26. Dezember 2026 · Version 154 · Editorial Smartphone Contact Sheet

Auf Smartphone-Produktseiten bleibt das 4:5-Leitbild mit Wischfunktion erhalten; eine mittige Linienpagination mit 44 px großen Bedienzielen ersetzt die kleine Bildreihe. Modell, Preis und Anfrage erscheinen vor dem zweispaltigen Detailraster (4:5, 8 px Abstand). Das aktive Leitbild wird nicht wiederholt; weitere Fotos öffnen die Originalansicht direkt, beim Schließen bleibt die Auswahl und der Fokus erhalten. Tablet- und Desktop-Layouts, Produktdaten, CMS und Zugriffsrechte bleiben unverändert.

168 Modultests, 368 CMS-Integrationsprüfungen, Typprüfung, Build sowie lokale DOM-/Routing-Prüfungen beider Sprachen bestanden. Live-Ansicht: 320, 390, 430, 844 × 390, 820 × 1180 und 1440 × 900 ohne horizontale Überbreite; Bildwechsel, Originalansicht (5/5), Rückkehr und Fokus geprüft. Kein physisches iPhone/Safari getestet.

Privat aktiviert mit Sites-Commit `40953a1d79eaf2c715f881f10905b5779786f2c1`. GitHub-Abgleich auf Basis `c77ef4dd8ba89bf3b5e15e98a54abdcd7d2a9857`.

## 26. Dezember 2026 · Version 153 · Editorial Tablet Contact Sheet

Auf Tablet-Detailseiten ersetzt ein 2-spaltiges Raster (4:5, 8 px Abstand) die kleine Vorschaubildreihe. Das Leitfoto bleibt auf voller Spaltenbreite, wird nicht wiederholt; bei ungerader Anzahl wird das letzte Detailfoto zentriert. Öffnen der Originale mit einem Tipp, Rückkehr zur selben Galerie mit Fokus auf der gewählten Aufnahme. Die Galerie scrollt mit dem Inhalt; Smartphone, große Desktop-Ansichten, Karten, CMS, Originalfotos und Zugriffsrechte unverändert. Zusätzlich gilt das Raster für 1200–1439 px breite Touch-Geräte ohne Hover mit ausreichender Fensterhöhe.

167 Modultests, 368 CMS-Integrationsprüfungen, Typprüfung, Build und lokale DOM-/Routing-Prüfungen beider Sprachen bestanden. Live: Daytona bei 820 × 1180, 744 × 1133, 1194 × 834; Breitling mit drei Detailaufnahmen (letzte zentriert), Smartphone bei 390 px, Originalbild und Escape-Rückkehr mit Fokus geprüft, EN und DE. 33 Fenstergrößen ohne horizontale Überbreite. Während der schnellen Größenprüfung im iframe wurden vorübergehend Warnungen zur noch nicht aktualisierten Dialog-Kennzeichnung ausgegeben; die direkte Prüfung nach dem Größenwechsel bestätigte die korrekte Kennzeichnung und Bildanordnung. Kein physisches iPad/Safari oder großer Touch-Tablet-Modus getestet.

Privat aktiviert mit Sites-Commit `3787ad5ca03be03826a99687727c4e6c6ec44268`. GitHub-Abgleich auf Basis `68c5d61217b115982ec55ed4dc721530976f0965`.

## 26. Dezember 2026 · Version 151–152 · Editorial Tablet Spread

Die Uhren-Detailseiten zeigen auf Tablet-Fenstern von 720–1199 CSS-Pixeln und mindestens 600 px Höhe ein Magazinlayout: 4:5-Galerie links, Produktinformationen rechts. Kompakte Thumbnails und höhenbegrenzte, sticky Galerie, responsive Überschrift und früh sichtbarer Preis/Anfrage. Version 152 verfeinert die technischen Daten mit festen 40/60-Spalten. Smartphone- und große Desktop-Layouts, Produktdaten, CMS-Inhalte, Funktionen und Zugriffsrechte bleiben unverändert.

166 Modultests, 368 CMS-Integrationsprüfungen, Typprüfung, Build und lokale DOM-Prüfungen beider Sprachen bestanden (151); gezielte Galerietests und Build erneut bestanden (152). Live-Prüfung von 151: Rolex über 33 simulierte Fenstergrößen ohne horizontale Überbreite; 820 × 1180 und 1194 × 834 zweispaltig, IWC bei 744 × 1133. Bildwechsel und vollständiges Original im Vollbild geprüft. Kein physisches iPad oder Safari getestet.

Privat aktiviert mit Sites-Commit `61f89aacc49e3ed3cfe7b986b1ca30babe305587`. GitHub-Abgleich auf Basis `f49e119b27b50a46fbae115cfcbd735ceacd00b3`.

## 26. Dezember 2026 · Version 150 · Randfüllende Produktdetailfotos

Der 4:5-Rahmen wird auf den Produktdetailseiten und in der zugehörigen CMS-Vorschau stets proportional ausgefüllt. Der gespeicherte Fokus bleibt wirksam; ältere Contain-Vorgaben erzeugen keine freien Ränder mehr. Abweichende Originalformate werden visuell zugeschnitten; Vollbild und Zoom zeigen das Original weiterhin vollständig. Sonstige Layouts, Inhalte, Medien und Zugriffsrechte unverändert.

165 Modultests, 368 CMS-Integrationsprüfungen, Typprüfung, Build und lokale DOM-Prüfungen beider Sprachen bestanden. Auf der privaten Omega-Detailseite Desktop und 390-px-Mobilvorschau: alle fünf Bilder mit cover im 4:5-Rahmen; Vollbild contain und Öffnen/Schließen geprüft. Kein physisches Apple-/Android-Gerät getestet.

Privat aktiviert mit Sites-Commit `5add2996ab3b7746ab07697ca29888d11436726f`. GitHub-Abgleich auf Basis `a6f04d9bbfe18ee1e0ea2b992f0ea18fccd184f5`.

## 26. Dezember 2026 · Version 149 · Editorial Portrait und Vollbild

Die auf Version 148 eingeführte 4:5-Detailgalerie wurde nach der Sichtprüfung verfeinert. Fotos standardmäßig vollständig im 4:5-Rahmen; expliziter Detailausschnitt im CMS weiterhin möglich. Zentrierte 4:5-Vorschaubilder, Ein-Tap-Vergrößerung, Tiefschwarz-Vollbild mit Originalformat, runde Zoom- und Schließen-Bedienelemente, direkte Thumbnail-Auswahl, dunkle Zoom-Scrollleisten. Responsive Bildgröße und 44-px-Bedienflächen. Produktdaten, Kartenübersicht, CMS-Inhalte, Anfrage und Zugriffsrechte unverändert.

164 Modultests, 368 CMS-Integrationsprüfungen, Typprüfung, Build und lokale DOM-Prüfung bestanden. Live: Omega-Detail bei 25 simulierten Fenstergrößen (320–1920 px), keine Überbreite; alle fünf Produktdetailgalerien bei 390 px mit Seitenverhältnis 4:5 bestätigt. Desktop-/Mobil-Vollbild, Zoomgeometrie, Bildindex-Rückkehr und AP-Querformatansicht bei 844 × 390 geprüft. Keine physischen Geräte oder Safari getestet.

Privat aktiviert mit Sites-Commit `91719009103f75cd237c5f6c20a6d0ea9423d10a`. GitHub-Abgleich auf Basis `d80ffa170fde4991a3e8c3bb01063bb30ff91491`.

## 26. Dezember 2026 · Version 147 · Dezente Galerie-Bedienelemente

Schwarze rechteckige Bildaktionen ersetzt durch warme, 36 px große Kreise mit 88 % Deckkraft und 44 px Bedienflächen. Mobil und bei Touch keine Pfeile; Desktop-Pfeile ausschließlich bei Hover oder Tastaturfokus mit 180 ms Übergang. Transparente, mittige 12-px-Auswahllinien direkt unter den Fotos auch am Desktop; aktive Linie 2 px, inaktive 1 px. Modelllinks nur auf Desktop bei Hover unterstrichen, Tastaturfokus erhalten. Bildformat, Raster, Typografie, gespeicherte Bilder, CMS und Geschäftslogik unverändert. Kein Eingriff in die vorhandene Swipe-Logik.

161 Modultests, 368 CMS-Integrationsprüfungen, Typprüfung, Build und lokale DOM-Prüfung beider Sprachen bestanden. Die aktive private Seite zeigte bei 25 simulierten Fenstergrößen von 320 bis 1920 px alle fünf Karten ohne Überbreite, Textüberlappung oder versetzte Preise; Pagination, mobile Pfeillosigkeit und Bedienflächen geprüft. Visuelle Kontrolle der Desktop- und 390-px-Ansicht, Bildwechsel durch Ziehen im Browser, Linienauswahl, Tastaturbildwahl, Scrollen, Geschichte und Merkliste erfolgreich. Kein Test auf physischen Touchgeräten oder Safari.

Privat aktiviert mit Sites-Commit `a8d3fb9adf8a6788669488ff45ce02045034c352`. GitHub-Abgleich auf Basis `f95bca975dacf7601f065a2665bfa4f1267cf3ec`.

## 26. Dezember 2026 · Version 146 · Contemporary Quiet Luxury

Rahmenlose Galerie mit 4:5-Fotos, maximal drei Spalten am Desktop und zwei mobil mit 8 px Lücke. Desktop Marke und Preis auf einer Grundlinie, mobil Referenz und vorhandenes Baujahr/Durchmesser vor dem zeilenweise bündigen Preis. Die bestehenden Galerie-, Story- und Merklistelemente sind als Overlays angeordnet; Tastaturfokus, Hover und mobile Bedienung bleiben möglich. Listenansicht, Produktdetails, Produktdaten, gespeicherte Bilder, CMS und Zugriffsrechte unverändert. CMS-Bildausschnitt-Vorschau bleibt quadratisch; die öffentliche Galerie verwendet den vorhandenen Ausschnitt im Hochformat.

TypeScript, Produktionsbuild, 160 Modultests, 368 CMS-Integrationsprüfungen und lokale DOM-Prüfungen beider Sprachen bestanden. Die aktivierte private Galerie zeigte im Browser bei 25 Fenstergrößen von 320 bis 1920 px alle fünf Karten ohne Überbreite, Überlappungen oder versetzte Preise. Desktop- und 390-px-Ansicht visuell geprüft; alle fünf Erstbilder geladen. Bildwechsel, Buchsymbol, Merkliste, Ansichtswechsel und Desktop-Tastatursteuerung erfolgreich geprüft. Kein separater Test auf physischen Geräten oder Safari.

Privat aktiviert mit Sites-Commit `7f56275b0488bd299298b6ba814d41ff06e3db0d`. GitHub-Abgleich auf Basis `d8568c51ea29e674441190def8b705287e29cba6`.

## 26. Dezember 2026 · Version 145 · Premium-Typografie der Uhrenkarten

Marke und Status, Modell, Spezifikationen und Preis bilden eine klare Hierarchie mit den vorhandenen Schriften und Farben. Preis und „Preis auf Anfrage“ stehen mit Flexbox unten bündig; geschlossene Galeriekarten haben gleich hohe, natürlich wachsende Rasterzeilen. Mobile Galerie und Liste erhalten kompakte Anpassungen. Bilder, Galeriebedienung und Geschichte bleiben unverändert. Die interne Layoutprüfung kontrolliert Kartenhöhen und Preispositionen.

159 Einzeltests, Typprüfung, Produktionsbuild und 368 isolierte CMS-Integrationsprüfungen erfolgreich. Deutsch und Englisch mit sechs simulierten Breiten lokal geprüft. Auf der privaten Website wurden 25 Fenstergrößen (320–1920 px), jeweils fünf Karten ohne horizontale Überbreite, Textüberlappung oder ungleich ausgerichtete Preise geprüft. Sichtprüfung bei 390 und 1440 px, Bildwechsel, Geschichte, Liste und Sprachwechsel erfolgreich. Die Prüfung meldet weiterhin kleine Galeriepunkt-Bedienflächen und bei einigen schmalen Ansichten rund 24 px hohe Modelllinks; das Bild bleibt als großer Link bedienbar. Keine Prüfung auf physischen Geräten, keine echten Anfragen ausgelöst.

Privat aktiviert mit Sites-Commit `21e2a7737264ccf72f8f4b7f833d7bab648e828a`.

## 26. Dezember 2026 · Versionen 140–144 · Mobile Karten und einheitliches Angebot

Versionen 140–143 ergänzen das kompakte mobile Raster, quadratische Fotos, mittige 4-px-Punkte, Buchsymbol und umbrechende Modell- und Referenztexte. Version 144 vereinheitlicht Preisfeld, Anzeige, Detailseiten und Anfragen. Automatische Beispielhinweise wurden entfernt; bestehende nicht bestätigte Modellporträts bleiben intern unterscheidbar. CMS-Daten und dynamische Medien wurden nicht verändert oder neu exportiert. Version 144: 158 Einzeltests, Typprüfung, Build, 368 CMS-Integrationsprüfungen und 25 mobile/desktop Browsergrößen erfolgreich; Preisfelder aller fünf Einträge im CMS geprüft.

| Version | Sites-Commit |
| --- | --- |
| 140 | `3bb175df2791bfbff3d1518175ee22d52b7fe246` |
| 141 | `fc797c205cf7f24b02f7a84baa34ccbfce72d4c0` |
| 142 | `4cbdd275b5e57bfd79eab6bb92c8161dbd43a5cb` |
| 143 | `07862c6cd7f43e005e587caa87f852458c33d1f3` |
| 144 | `dcd2fcbf993c40232a475e9454c046520bd1f0be` |


## 25. Dezember 2026 · Version 139 · Abschluss der Startseite

Unter den Uhren entfällt der dunkle About-Teaser mit Textauszug, Guilloché und Links. Die Fußzeile schließt direkt an die Boutique an. Die vollständige Geschichte auf der About-Seite, die Menüpunkte und das Journal mit seiner Gravur bleiben erhalten. Die Verwaltung blendet das frühere Linkfeld und den Hinweis zum Auszug aus. Gespeicherte CMS-Inhalte und Medien blieben unverändert.

Typprüfung, Produktionsbuild, 157 Einzeltests und 368 CMS-Integrationsprüfungen bestanden. Die lokale Prüfung umfasste zwölf Routen je Sprache sowie die simulierte Bedienung von Startseite und Journal bei sechs Breiten von 320 bis 1920 px. Das mobile Menü, die Leseliste und 48 Detailfälle der Uhrengalerie bestanden die Funktionsprüfungen. Die Browser-Vorschau war nicht erreichbar.

Privat aktiviert mit Sites-Commit `8e8b7881a05cd02eb019672b6053f5bf93d11f49`. Der GitHub-Abgleich baut auf `6ad13dc2efadf7cdd563e92d41576d01cf7299da` auf.

## 25. Dezember 2026 · Version 138 · Frankfurter Zeit in Tiefschwarz und Platin

Die Boutique beginnt unmittelbar unter der Navigation. Die sichtbare Überschrift und bis zu drei Hinweise kommen aus dem CMS. Die frühere Hero-Bildfolge samt Steuerung entfällt auf der Website und in der Entwurfsvorschau. Die Verwaltung bietet stattdessen die Texte des Einstiegs an. Bilddateien, Ausschnitte, CMS-Inhalte, Galerien und Zugriffsrechte blieben erhalten.

Das Guilloché „Horizont“ hinterlegt den About-Teaser und die Journalüberschrift. Die Mikro-Tapisserie erscheint in der Kopf- und Fußzeile und im hellen About-Seitenkopf. Das Journal öffnet jetzt die Leseliste, ohne zusätzlich den älteren Dialog für gruppierte Einträge auszulösen.

Typprüfung und Produktionsbuild waren erfolgreich. 157 Einzeltests und 336 CMS-Integrationsprüfungen bestanden. Die lokale Prüfung mit der vorhandenen Inhaltskopie umfasste zwölf Routen je Sprache. Simuliert wurden unter anderem die Leseliste, Menü und Fokus, Filter, Listen- und Kartenansicht sowie 48 Detailfälle mit Tipp- und Wischgesten. Für 16 Breiten von 320 bis 2560 px wurden die Gravur und die Kartenmaße rechnerisch geprüft, das Raster zusätzlich mit bis zu 200 % Schriftgröße. Die Browser-Vorschau war nicht erreichbar. Eine visuelle Abnahme auf realen Endgeräten steht aus.

Privat aktiviert mit Sites-Commit `d3a10a0a8e65ea58574be88fee88ab2a8c7dead5`. Der GitHub-Abgleich baut auf `599a94911455e43c23bb4ac16aad049f61ea4c5e` auf. Die ursprüngliche Sicherung von Version 104 bleibt unverändert.

## 24. Dezember 2026 · Version 137 · Nur die Farbpalette

Die Website verwendet wieder den Aufbau von Version 135, einschließlich der ursprünglichen Navigation, der Startseite mit Bildwechsel, der Uhrenkarten und der responsiven Liste. Typografie, Texte, Bilddateien, Funktionen und Verwaltungsoberfläche entsprechen diesem Stand. Die zusätzlichen Elemente von Version 136 wurden zurückgenommen. CMS-Daten und dynamische Medien blieben unverändert.

Aus Version 136 bleiben die Farben erhalten. Kopf- und Fußzeile verwenden Tiefschwarz, die hellen Flächen Papierweiß und Leinen. Die Akzentwörter und die Linie unter dem Logo verwenden die zum Hintergrund passende Bronze. Auch die Farbangabe für den Browser und die CSS-Versionen wurden aktualisiert.

TypeScript und Produktionsbuild waren erfolgreich. 154 Einzeltests und 283 CMS-Prüfungen bestanden. Im lokalen Vergleich von zwölf Seiten auf Deutsch und Englisch stimmten alle 24 HTML-Antworten bis auf die Browserfarbe und die Versionsangaben der Stylesheets mit Version 135 überein. Die simulierten Interaktionen umfassten die fünf Uhren, Ansichtswechsel, Filter, Merkliste und 48 Tipp- und Wischgesten. Eine visuelle Kontrolle im Vorschau-Browser war wegen eines Verbindungsfehlers nicht möglich.

Privat aktivierte Version 137 mit Sites-Commit `b3e7f250c0ce13cc7a8fbc79abe1e588e6c11605`. Der Abgleich mit GitHub baut auf `fe8faa64ca21d7e464bc06ae300a03696598a5cf` auf.

## 24. Dezember 2026 · Version 136 · Frankfurter Zeit

Die private Website verwendet ein gezeichnetes Zifferblatt mit Frankfurter Ortszeit, eine mittige Wortmarke und Bronzeakzente. Die alphabetische Uhrenliste öffnet auf Wunsch die Fotogalerie. Merkliste, Bildposition, Filter und Rückkehr zur gewählten Ansicht sind berücksichtigt. Der Journalumschlag, die persönliche Kurzvorstellung und die Fußzeile funktionieren unabhängig von den Produktfotos. Die Texte des Einstiegs und der Kontaktaufruf sind im CMS editierbar. Der neue Auftritt verwendet lokal gelieferte Schriften. Die bestehenden CMS-Daten, Uhrenbilder, Zugriffsrechte und Abhängigkeiten blieben unverändert.

160 Einzeltests, 267 CMS-Integrationsprüfungen, Typprüfung und Produktionsbuild bestanden. 26 geänderte öffentliche Dateien wurden bytegenau mit dem Build verglichen. Lokale Routenprüfung von je zwölf Seiten in Deutsch und Englisch und 48 simulierte Bildinteraktionen mit dem veröffentlichten Beispielbestand. Der Vorschaudienst war nicht erreichbar. Eine visuelle Prüfung im Browser und auf echten Endgeräten steht aus.

Privat aktivierter Sites-Commit `72dd8f00eae5442ffa3ff8be0248c0cd9ea65bb9`. Der Ausgangsstand war Version 135 mit GitHub-Commit `4b172dda06c9366da47d4b6f38e2ca65f458e9b1`.

## 23. Dezember 2026 · Versionen 134 und 135 · Responsive Uhrenliste

Filter, Merkliste, Ansichtswechsel, Uhren und Angebotshinweis sind in der Liste an gemeinsamen Außenkanten ausgerichtet. Breite Karten zeigen die Bedienzeile direkt unter den Uhrendaten. Auf schmalen Karten reicht sie über die ganze Breite. Version 135 vereinheitlicht die Position des Status unter dem Markennamen auf kleinen Bildschirmen, zeigt dort alle drei Hinweise und ergänzt die englische Übersetzung des Angebotshinweises. Keine Änderungen an CMS-Daten, Fotos, Berechtigungen oder Abhängigkeiten.

154 Einzeltests, 259 CMS-Integrationsprüfungen, Typprüfung, Produktionsbuild und Prüfung der ausgelieferten Dateien bestanden. Startseite, fünf Uhrendetails, About, Anfragen, Journal und drei Artikel in Deutsch und Englisch im lokalen Testbestand geprüft. Der lokale Vorschau-Dienst war nicht verfügbar. Auf der privaten Website wurden in Chrome je 25 Fenstergrößen von 320 bis 1920 px in beiden Sprachen geprüft. Jeweils fünf Karten, kein horizontaler Seitenüberlauf und keine gemeldeten Kartenfehler. Bildwechsel und Geschichte in V134, Tastaturwechsel zwischen Liste und Galerie sowie mobile Statuszeilen in V135 geprüft. Bei bereits geöffneten Seiten war der aktualisierte englische Hinweis teilweise erst nach einem erneuten Sprachwechsel sichtbar. Keine physischen Geräte oder Safari geprüft.

Privat aktiviert. Sites-Commit V134 `c2e21248604f4b10e1b340432b8fc92c662afd90`. Aktive V135 `31979a84a327645260bc8ff4e509d30a7ef2eb5e`.

## 21. Dezember 2026 · Version 133 · Durchgehender Header

Der gemeinsame Header läuft auf Startseite, Journal, About, Anfragen sowie Detailseiten über die gesamte Breite im normalen Seitenfluss. Außenabstand, Rahmen, Rundungen, Schatten und die Überlagerung des Hero entfallen; der Hero erhält seine ursprünglichen Mindesthöhen zurück. Das mobile Menü schließt über die gesamte Breite an, sichere Bildschirmränder sind Teil der Kopfzeile. Das bestehende Quarzgrau/Kupfer-Konzept mit zweizeiliger Wortmarke bleibt bestehen. Tapisserie-Deckkraft 20 %, bis 760 px 14,4 %. Unveränderte Navigation, Sprachlogik, CMS-Daten, Fotos, Abhängigkeiten und Zugriffsrechte.

153 Einzeltests, 259 CMS-Integrationsprüfungen, Typprüfung und Produktionsbuild bestanden. Sechs Besucherrouten in Deutsch und Englisch auf die gemeinsame Kopfzeile geprüft. Die aktive private Website in Chrome bei 1348 px Inhaltsbreite visuell geprüft: Startseite und Journal ohne Lücke am Header, Hero beginnt direkt unter der 96 px hohen Kopfzeile, kein horizontaler Überlauf. Die lokale Browser-Vorschau war wegen fehlender Preview-Infrastruktur nicht verfügbar; neue mobile und Tablet-Sichtprüfungen sowie iPhone-Safari auf einem physischen Gerät stehen aus.

Privater Sites-Commit `807f24f3c875627c98ada820cf1826c527705a71`.

## 21. Dezember 2026 · Version 132 · Schwebender Header mit Original-Logo

Die private Website verwendet den schwebenden Header in Quarzgrau mit Tapisserie, der zweizeiligen DM-Sans-Wortmarke, Kupferlinie und einer feinen Kontur für die Anfrage. Auf der Startseite liegt er über dem Hero, auf Unterseiten behält er seinen eigenen Platz. Die Bühne berücksichtigt die bisherige Höhe des Seitenkopfs. Die Bildpositionen bleiben im CMS. Kein Suchfeld im Header. Suche und Filter der Boutique bleiben erhalten.

Die Quellbäume der Versionen 127 bis 129 waren identisch. Version 130 führte den Header mit gemeinsamer Navigation ein. Version 131 schützte das mobile Sprachziel vor dem Umschreiben durch die Seitensprache. In Version 132 steuert CSS die Sichtbarkeit der Menütaste unmittelbar beim Größenwechsel. Auf kleinen Bildschirmen zeigt sie die vier Navigationsziele an. Ohne JavaScript bleiben die Links sichtbar. Keine Änderung an Zugang, CMS-Daten, Fotos oder Abhängigkeiten.

152 Einzeltests, 199 CMS-Integrationsprüfungen, Typprüfung und Produktionsbuild bestanden. Zwölf Seiten je Sprache mit den gebauten Dateien geprüft. Im Browser wurden Menü, Escape, Sprachwechsel in beide Richtungen und die Navigation geprüft. Die abschließende Layoutprüfung der privaten Website in Chrome meldete auf zehn Seiten bei jeweils 25 simulierten Fenstergrößen von 320 bis 1920 px keine Auffälligkeiten. Kein Test auf physischen Mobilgeräten.

Privater Sites-Commit `971da4719adcab0d25e8273c59542c46cfdd94c6`.

## 19. Dezember 2026 · Version 127 · iPhone-Safari-Randflächen

Die Änderungen aus GitHub `67eebd5` an `app/site-response.ts` und `public/safari-edge.css` wurden unverändert privat aktiviert. Die Seiten setzen `viewport-fit=cover` und die Browserfarbe `#49433F`. Auf schmalen WebKit-Ansichten bis 760 CSS-Pixeln sind die Randflächen quarzgrau und der Hauptbereich bleibt hell. Keine Änderungen an CMS-Daten oder Zugriffsrechten.

149 Einzeltests und 185 CMS-Integrationsprüfungen bestanden. Typprüfung und Produktionsbuild erfolgreich. Die Ausgabe von zwölf Seiten je Sprache wurde lokal auf die neuen Angaben und das Stylesheet geprüft. Im Chrome-Browser meldete die aktive Website bei zehn Seiten in je 25 Fenstergrößen keine Auffälligkeit. Die Kollektion zeigte in allen 25 Größen fünf Karten ohne horizontale Überbreite. Ein Test der nativen Safari-Leisten und sicheren Abstände im Hoch- und Querformat auf einem echten iPhone steht aus.

Privater Sites-Commit `2af11ec2035f93167b5e7db4387a9b89e7896d85`.

## 19. Dezember 2026 · Version 126 · Kompakte Sprachauswahl

Der gemeinsame Header zeigt DE und EN bei Standardschrift in einem Rahmen von 76 × 32 CSS-Pixeln. Beide Links behalten getrennte Bedienflächen von jeweils 44 × 44 CSS-Pixeln. Das Stylesheet wird mit aktualisierter Versionskennung geladen. Sprachlogik, CMS und Inhalte bleiben unverändert.

149 Einzeltests und 185 CMS-Integrationsprüfungen bestanden. Typprüfung und Produktionsbuild erfolgreich. Lokale Prüfung von zwölf Seiten je Sprache. Auf der privaten Website wurden die Maße bei 320, 390, 768, 1024, 1440 und 1920 Pixeln Fensterbreite im Browser geprüft. Sprachwechsel in beide Richtungen, Tastaturfokus und Klick im erweiterten Randbereich erfolgreich. Die mobilen Größen wurden im Browser simuliert.

Privater Sites-Commit `b64d06b1aca27d255d105acadcaebe6bae8ee417`.

## 19. Dezember 2026 · Version 125 · Verwaltung nach Website-Bereichen

Version 124 ersetzt die frühere Bereichsliste durch eine Übersicht mit dem ersten Titelbild, Uhren und Artikeln des CMS-Entwurfs. Die Fotos führen in den passenden Editor. Die Navigation, die Felder für Seitentexte und die englische Textauswahl orientieren sich an der aktiven Website. Uhrenkabinett, Collectibles, Markenwelt, „Neu eingetroffen“ und nicht mehr verwendete Einleitungen sind ausgeblendet. Die Daten bleiben erhalten. Mediathek und Bildauswahl haben eine Suche. Die Vorschau öffnet den zur Auswahl passenden gespeicherten Stand. Vor dem Übernehmen aller Änderungen gibt es eine Bestätigung. Version 125 richtet die Kartenbilder bündig aus und verwendet die Modellnamen und Preisformatierung der Boutique.

149 Einzeltests und 160 CMS-Integrationsprüfungen bestanden. Typprüfung und Produktionsbuild erfolgreich. Die lokale Prüfung umfasste zwölf Besucherseiten je Sprache. Auf der privaten Website wurden im Desktopbrowser alle Verwaltungsbereiche, Bildauswahl, Suche, FAQ, die Smartphone-Vorschau des Titelbilds und die Breitling-Detailvorschau geprüft. Die mobile Bedienung der Verwaltung wurde nicht auf einem separaten Gerät getestet. Schreibvorgänge wurden ausschließlich mit isolierten Testdaten geprüft. Die Versandkonfiguration blieb unverändert.

Privater Sites-Commit `2fd38e7ca80e950ffe41c3214f0cfd96cf863666`.

## 18. Dezember 2026 · Version 123 · Quarzgrau und Kupfer

Version 122 vereinheitlicht die Farben der deutsch- und englischsprachigen Besucherseiten. Quarzgrau rahmt die Website ein. Kaschmirgrau trennt Boutique und Einstiege von den Leseflächen in Papierweiß. Karten und Eingabefelder sind porzellanfarben. Midnight Ink und zwei Kupfertöne sorgen für Kontrast. Das Tapisserie-Relief im About-Einstieg bleibt sichtbar. Version 123 verbessert die Lesbarkeit der deaktivierten Schaltfläche „Anfrage senden“. Beide Änderungen lassen Bildmaterial, CMS-Inhalte, Administration und Zugriffsrechte unverändert.

145 Einzeltests und 146 CMS-Integrationsprüfungen bestanden. Typprüfung und Produktionsbuild erfolgreich. Die lokale Prüfung mit einer Kopie der Inhalte umfasste zwölf Seiten je Sprache. Die interne Layoutprüfung auf der privaten Website meldete bei zehn Seiten und jeweils 25 simulierten Fenstergrößen keine Auffälligkeiten. Die Sichtprüfung umfasste auch die drei Titelbilder und die Geschichte der Breitling. Der Anfrageversand ist wie beim Export noch nicht eingerichtet. Es wurde keine Anfrage verschickt.

Privater Sites-Commit `5bd6c32aab18c69ffefaa76fc6f43dff1d4acb49`.

## 17. Dezember 2026 · Version 121 · Quarzgrau für Kopf- und Fußzeile

Die gemeinsame Kopf- und Fußzeile verwenden #49433F. Der Seitenkopf hat ein transparentes Tapisserie-Relief, helle Schrift und helle Kupferlinien. Das Footer-Logo bleibt kupferfarben. Die Boutique, der About-Einstieg und das CMS sind unverändert. Version 119 enthielt die Farbänderung. Bei der Browserprüfung waren noch alte Styles aktiv. Version 120 versieht die drei zugehörigen CSS-Verweise gemeinsam mit einer Versionskennung. Version 121 gibt den Links der Fußzeile einen hellen Fokusrahmen für die Tastaturbedienung.

143 Unit-Tests, Typprüfung, Build und 142 CMS-Integrationsprüfungen bestanden. Geprüft wurden außerdem die gebauten Dateien und deutsch- und englischsprachige Seiten mit einer lokalen Kopie der CMS-Inhalte. Die Startseite zeigte in Version 120 bei 25 simulierten Fenstergrößen von 320 bis 1920 px keine horizontale Überbreite. In Version 121 wurden die Hintergrundfarben beider Bereiche auf Deutsch und Englisch sowie der helle Tastaturfokus im Footer im Browser bestätigt.

Privat aktiviert mit Sites-Commit `d5971f6adbed7bc2717d836da66c5afdd5f0d880`.

## 17. Dezember 2026 · Version 118 · Reading Room

Die Journalübersicht zeigt einen wechselbaren Leitartikel, Suche, Themenfilter, lokale Leseliste und weitere Artikel aus dem CMS. Die Einzelansicht erhält eine helle Lesefläche, ein Lesezeichen und einen Rückweg zu den gewählten Filtern. Die Datenbank, Originalfotos, Startseite und Boutique bleiben unverändert.

142 Unit-Tests, Typprüfung, Build und 140 CMS-Integrationstests bestanden. Übersicht und Artikel mit deutschen und englischen Inhalten geprüft. Die aktive Journalübersicht zeigte in 25 Browserfenstern von 320 bis 1920 px keine horizontale Überbreite. Suche, Leseliste, Beitragswechsel und Rücksprung zum gewählten Beitrag im Browser geprüft. Die Mobilprüfung erfolgte mit simulierten Fenstergrößen.

Privat aktiviert mit Sites-Commit `1d9a661352d048028f50823c9a7028cc2c79247d`.

## 16. Dezember 2026 · Version 117 · Geschichte zur Superocean 44

Die Breitling-Karte hatte keinen Text für das ausklappbare Feld. Die Website ergänzt für dieses Exemplar „Eine Minute in Gelb“ auf Deutsch und Englisch und zeigt den Text auch auf der Detailseite. Eigene CMS-Inhalte haben Vorrang. Die gespeicherten CMS-Daten und Fotos bleiben unverändert.

138 Unit-Tests, Typprüfung, Build und 140 CMS-Integrationsprüfungen bestanden. Galerie, Liste und Bildwechsel auf Deutsch und Englisch im Funktionstest geprüft. Im Browser am Desktop geöffnet und geschlossen, bei 390 px Breite das Buchsymbol und den Link zur Geschichte auf der Detailseite geprüft. Kein Test auf einem physischen Smartphone.

Sites-Commit `9b32ac11240da9050efa2ad55f822b4ace1b48ac`.

## 16. Dezember 2026 · Version 116 · Premium-Galerie

Der Abgleich übernimmt die Änderungen der Website seit Version 109 in einem gemeinsamen Stand. Versionen 110 bis 115 ergänzen die vier Modellporträts mit 20 statischen Bildern, Detailansichten, Anfrageverhalten und die mobile Bedienung. Version 116 vereinheitlicht die Bildflächen und Kartenhöhen, trennt Fotowahl und Produktinformation und übernimmt das ausgewählte Foto beim Wechsel zur Detailseite. Die Merkliste bleibt lokal im Browser.

Die aktive Website verwendet fünf Karten mit insgesamt 24 Bildern. Der bestehende CMS-Export aus Version 104 und seine Prüfsummen bleiben erhalten. Die vier Breitling-Bilder stammen aus dem CMS. Der Abgleich enthält keine neue Sicherung der produktiven Datenbank.

Prüfungen bestanden mit 136 Unit-Tests, Typprüfung, Build und 140 CMS-Integrationsprüfungen. Nach der Aktivierung wurden im Browser zehn Seiten in je 25 Fenstergrößen ohne Layoutauffälligkeit gemessen. Beim ersten Aufruf trat ein Modul-Ladefehler auf, der nach dem Neuladen nicht mehr auftrat. Die Messungen umfassen keine physischen Geräte.

| Website-Version | Sites-Commit |
| --- | --- |
| 110 | `a2eead75287777e34f6d5e635e9d25afb6aa3d27` |
| 111 | `6d97809d91c4b3a8d2428ec0648015d15410663d` |
| 112 | `66c667266eb893a02095770e6e0cc0ec3d70b6de` |
| 113 | `581a60fa92343284e230e3dfc2e77ad74f9014f6` |
| 114 | `73e558ab2291d4dc32ef22a7f13134271f585c5f` |
| 115 | `2af040ce6667e1f44aea8740bc8b88ad5347294f` |
| 116 | `b245a4e2c59fac4bf50c52e3e14d9239b3998fd2` |

## 14. Dezember 2026 · Version 109

Die Startseite verwendet die manuelle Hero-Steuerung mit drei feinen Linien. Der aktive Balken schaltet weiter. Wischgesten bleiben erhalten, Pfeiltasten sind bei fokussierter Bildauswahl nutzbar. Die automatische Wiedergabe sowie Start- und Pausentaste entfallen. Die Motive, Verlinkungen und CMS-Inhalte bleiben unverändert.

Sites-Commit `dc5175d85c0fdb9a29a222de3db11d7387649857`. Build, Typprüfung, 123 Einzeltests und 140 Integrationsprüfungen erfolgreich. Der Vergleich mit den gesicherten Daten prüfte zwölf Routen und 15 Medien unter gesonderter Berücksichtigung des Teasers und der Hero-Steuerung. Die visuelle Browservorschau stand nicht zur Verfügung.

## 13. Dezember 2026 · Version 108

Die Startseite liefert den kurzen About-Einstieg mit direktem Link bereits im HTML aus. Das gilt auch für die geschützte Entwurfsvorschau. Für den Titel und den ersten Absatz sind englische Übersetzungen hinterlegt. Die vollständige Geschichte bleibt auf /about. Die CMS-Daten, Stile und Medien sind unverändert.

Sites-Commit `1872b82bb9efb9190255e7e2bb21c1a6690039ba`. Build, Typprüfung, 121 Einzeltests und 140 Integrationsprüfungen erfolgreich. Der lokale Vergleich mit dem ursprünglichen Datenstand prüfte zwölf Routen und 15 Medien. Für die Startseite wurden die beiden beabsichtigten Unterschiede in HTML und Seitendaten beim Vergleich gesondert geprüft. Eine visuelle Browserprüfung war nicht verfügbar.

## 13. Dezember 2026 · Versionen 106 und 107

Der Einstieg auf der About-Seite verwendet Midnight Ink und eine eigene dunkle Tapisserie mit unveränderter Geometrie. Helle Schrift und Kupferakzente erhalten den Kontrast. Version 107 stellt die kleine Einleitung vor die weiche Hintergrundfläche des Titels. Der Seitenkopf, die Boutique und der übrige About-Inhalt bleiben unverändert.

Sites-Commit `2d3a80ba95050f109bb20bdab7e472c0fafc9f27`. Build, Typprüfung, 117 Einzeltests und 136 Integrationsprüfungen erfolgreich. Test des Reliefmusters und der Textkontraste bestanden. Die lokale Browservorschau stand nicht zur Verfügung.

## 13. Dezember 2026 · Version 105

Die Boutique verwendet Mineralgrau für die Fläche und Porzellanweiß für Produktkarten, Galerieleiste, geöffnete Geschichten und Filter. Graphit und Schiefergrau unterscheiden Titel und Zusatzangaben. Feine Trennlinien und kupferfarbene Markierungen ergänzen die Karten. Bildausschnitte, Maße, Header, Hero und CMS-Daten sind unverändert.

Der veröffentlichte Sites-Commit ist `050484dbbde40736d27dde6f51e4af932aa6ddf4`. Geändert wurden vier Stylesheets und der Kontrasttest. Build, Typprüfung, 116 Einzeltests und 136 Integrationsprüfungen erfolgreich. Der lokale Worker mit dem gesicherten Inhaltsstand lieferte die zwölf deutschen HTML-Referenzen unverändert aus. Die englischen Routen und alle 15 Medien waren lokal abrufbar. Die Browser-Vorschau war nicht verfügbar. Die visuellen Prüfungen auf Mobilgeräten bleiben offen.

## 13. Dezember 2026 · Übergabepaket

Anwendungsstand V104 unverändert gesichert. Neu sind Übergabedokumentation, Git-Regeln, leere Variablenvorlage, lokale Wiederherstellung, Prüfsummen, CMS-Snapshot und zusätzliche Ressourcenkopien. Keine neue Website-Version veröffentlicht. Die [Versionsliste](docs/versionen.tsv) enthält sämtliche 104 gespeicherten Versionsnummern und Commit-IDs. Die folgenden Meilensteine fassen Dateiverlauf und mitgelieferte Projektberichte zusammen. Ein gespeicherter Stand bedeutet nicht automatisch eine Veröffentlichung.

| Versionen | Datum 2026 | Nachvollziehbare Entwicklung |
| --- | --- | --- |
| 104 | 11.12. | Ausgangsstand des Exports. Kompakter zweizeiliger mobiler Header mit Wortmarke, Sprachen und vier Links. Separate Studie zu mobilen Karten. |
| 98–103 | 10.12. | Katalog auf der Startseite, Weiterleitung der Boutique, graue Tapisserie in Header und About, lokale Farb- und Kontrastregeln. |
| 95–97 | 09.–10.12. | Quadratische Produktbilder, kontextabhängige Ausschnitte im CMS, randfüllende Galerie und angepasste Bildpositionierung. |
| 89–94 | 08.12. | About-Texte und Relief, Hero-Editor und mobiler Fokus, Journal-Mosaik. |
| 75–88 | 06.–08.12. | Galerie, Zoom, unterschiedliche Darstellungsvarianten, administrative Bildauswahl, kompaktere Produktkarten und Hero. Mehrere Zwischenstände wurden überarbeitet. |
| 70–74 | 01.–04.12. | FAQ, Ausrichtung, Wechsel zur Marke Watches by Marc, Kupferakzente und Ivory-Noir-Stile. |
| 64–69 | 09.–16.11. | Editorial Folio, Geschichten, Admin-Suche, flüssige Seitenbreiten und Hero-Karussell. |
| 50–63 | 08.–09.11. | Adaptiver Katalog, Produktdetail, produktbezogene Anfragen, Midnight Ink, Bildrahmen, Galerie und Lightbox. |
| 42–49 | 02.–07.11. | Wortmarke, Journal, About, Anfragen, Anhänge, responsive Seitenhülle und Sprachauswahl DE/EN. |
| 31–41 | 29.–31.10. | Markenkarussell, Bestandsfilter, Artikelbezug, Kabinett, editierbare Seitentexte und Farbentwicklung. |
| 12–30 | 27.–28.10. | Katalog und Journal, Artikelseiten, redaktionelle Kennzeichnungen, Filter und Eingabehilfen. |
| 1–11 | 25.–26.10. | Erste statische Fassung, Umstieg auf Worker und CMS, Datenschema, Sammlung und Boutique. |

## Inhaltsstand

Revision 50 wurde am 10. Dezember 2026 um 15:34 Uhr MEZ gespeichert und veröffentlicht. Die Quellcodeversion und die CMS-Revision werden separat gezählt. Der Export enthält den am 13. Dezember ausgelieferten Inhalt. Ein vollständiger Verlauf der redaktionellen Bearbeitungen liegt nicht vor.
