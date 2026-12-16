# Entwicklung von Watches by Marc

## 16. Dezember 2026 · Galerieentwurf, Korrektur 1

In der ersten Vorschau zeigte das Desktop-Raster nur schmale Bildstreifen. Die Karten bestimmen ihre Höhe nun unabhängig von den verschachtelten Zeilen der Nachbarkarten. Das äußere Raster gleicht die Gesamthöhe pro Reihe an. Die getrennte HTML-Vorschau prüft zusätzlich, ob die Bild- und Textbereiche innerhalb der jeweiligen Karte liegen.

129 Unit-Tests einschließlich einer zusätzlichen CSS-Prüfung, Typprüfung, Build, 140 CMS-Prüfungen und 17 Routen je Sprache erfolgreich. Die Browserabnahme der Korrektur steht aus.

## 16. Dezember 2026 · Galerieentwurf zur Abnahme

Separater Branch auf Basis von Version 109. Die vorhandenen Karten unterstützen Galerie und Liste, eine lokale Merkliste, direkte Bildlinks und eine eigene Leiste für Bildwahl und Geschichten. Die mobile Detailansicht öffnet Fotos über eine vollflächige Taste. Filter, CMS-Bildpositionen und Produktinformationen bleiben erhalten.

128 Unit-Tests, Typprüfung, Build und 140 CMS-Prüfungen erfolgreich. Zusätzlich 17 Routen je Sprache und 15 Medien geprüft. Die visuelle Browser- und Geräteabnahme steht aus. Keine Veröffentlichung. [Gestaltung, Dateiliste, Prüfprotokoll und offene Punkte](docs/GALERIE-ENTWURF.md).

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
