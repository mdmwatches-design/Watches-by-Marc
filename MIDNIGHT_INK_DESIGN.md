# Maison de Marc – Midnight Ink

Umsetzung vom 8. November 2026 im bestehenden Projekt. Noch nicht veröffentlicht. Die bereits lokalen Auditkorrekturen bleiben enthalten; dieser Gestaltungsschritt verändert keine Geschäftslogik oder Datenmodelle.

## Farbrollen und Verteilung

Die gemeinsame Quelle für öffentliche Website und Verwaltung ist `public/heritage-tokens.css`. `public/midnight-theme.css` legt die Oberflächenverteilung nach den bestehenden Komponentenstyles fest. Der Dateiname `heritage-tokens.css` bleibt aus Kompatibilitätsgründen erhalten; sein Inhalt ist vollständig auf die neue Palette umgestellt.

| Rolle | Farbe / Token | Verwendung |
| --- | --- | --- |
| Marke / Text / Primäraktion | Midnight Ink `#192A33` | Header, Überschriften, Buttons, Journalband auf der Startseite, Artikelkopf |
| Page | Gallery White `#FAFAF8` | Boutique, Detailseiten, Artikel-Leseflächen, Journalübersicht |
| Section | Mineral Mist `#E7E9E8` | Neu eingetroffen, Filter, Kabinett, About-/Anfragen-Einleitung |
| Surface | Pure White `#FFFFFF` | Produktkarten, Formularfelder, Verwaltungspanels, Popover |
| Accent | Oxide Copper `#926249` | Kleine Markendetails, feine Linien, dekorative Akzente |
| Secondary Text | Slate `#4F5C63` | Beschreibungen, Referenzen, Metadaten, Hilfstexte |
| Border | Soft Border `#D2D7D8` | Dekorative Trennlinien und Kartenabgrenzung |
| Control Border | `#738087` | Erkennbare Formulargrenzen; stärker als dekorative Linien |
| Accent Text | `#7D503A` | Gut lesbare kleine redaktionelle Akzenttexte |
| Hover | `#304752` | Primäre Interaktionen |
| Selected | `#DCE2E4` | Gewählte Formulartypen und Admin-Einträge |

Semantische Rollen für Fokus, deaktivierte Elemente, Erfolg, Warnung, Fehler und deren Flächen sind ebenfalls zentral definiert. Funktionale Statusfarben sind bewusst vom Markenakzent getrennt. Vorhandene Zustandsbeschriftungen, Checkbox-/Radio-Zeichen und Unterstreichungen bleiben erhalten; Zustände werden nicht nur über Farbe vermittelt.

Die Startseite verbindet helle Flächen und Mineral Mist mit einem gezielten dunklen Editorial-Band. Die Boutique ist nun überwiegend hell; ihre Fotos und Produktangaben stehen im Vordergrund. Der Journalindex ist hell, der Artikelkopf bleibt dunkel und der Lesebereich hell. Das Kabinett erhält eine ruhige Mineral-Mist-Ausstellungsfläche mit weißen Karten. About und Anfragen werden durch helle Einleitungen beruhigt. Die Verwaltung verwendet dieselben Tokens mit dunkler Sidebar und weißen Eingabeflächen.

## Angepasste Komponenten

- Header, Navigation, Sprachumschaltung und Fußzeile.
- Boutique, Such-/Filterbereich, Auswahlzustände, Produktkarten, manuelle Flip-Rückseiten, Galeriebedienelemente und Empfehlungspopover.
- Produktdetailseite, verwandte Artikel, Bilderflächen und Lightbox.
- Journalübersicht, Startseiten-Journal, Artikelkopf, Leseflächen und Zitate.
- Kabinett und vorhandene Archiv-/Markenkomponenten.
- About, Anfragen und Verwaltungsoberfläche.

Entfernte Markenwelt und Inline-Detailansichten wurden nicht wieder eingeführt. Bestehende, gegebenenfalls ungenutzte Komponenten bleiben kompatibel gestaltet. Schriftfamilien, Inhalte, Bilddateien, Bildzuschnitte, Abmessungen, Breakpoints und Interaktionslogik bleiben unverändert. Markenlogos behalten ihre Originalfarben; keine globalen Farbfilter auf Fotos oder Logos.

## Bereinigung

Alte Palette- und Farbvariablennamen für Oxblood, Burgunder, Ivory und Champagne wurden in den aktiven Styles ersetzt. Die frühere dunkle Boutique-Overridegruppe wurde entfernt. Beige RGBA-Flächen nutzen nun zentrale neutrale Tokens. Alte Markenfarben sind in den öffentlichen CSS-Dateien nicht mehr enthalten. Brandkarten-Verläufe wurden durch ruhige weiße Flächen ersetzt; Schatten sind zurückhaltend und aus Midnight Ink abgeleitet.

Die Geometrie bleibt in den vorhandenen Komponentenstyles; die neue abschließende Themenebene ändert Oberflächen, Textfarben und Zustände. Das bestehende mehrschichtige CSS wurde nicht vollständig neu geschrieben.

## Kontrastprüfung

Berechnete opake sRGB-Paare, keine vollständige WCAG-Abnahme:

| Kombination | Verhältnis |
| --- | --- |
| Midnight Ink / Gallery White | 14,15:1 |
| Slate / Mineral Mist | 5,66:1 |
| Oxide Copper / Mineral Mist | 4,24:1 – nicht als normaler kleiner Text verwendet |
| Dunklere Kupfer-Textabstufung / Mineral Mist | 5,59:1 |
| Formulargrenze / Mineral Mist | 3,33:1 |

Die Regressionstests prüfen primäre, sekundäre und Akzenttexte auf den drei hellen Flächen, helle Texte auf dunklen Aktionsflächen, Statusmeldungen sowie Formulargrenzen. Fotohintergründe benötigen zusätzlich visuelle Prüfung; Galerie-Fokus besitzt eine zweifarbige Abgrenzung. Dekorative Soft-Border-Linien werden nicht als alleinige notwendige Eingabefeldgrenze verwendet.

## Verifikation und offene Punkte

- 70 Modul-/Regressionstests bestanden, einschließlich drei neuer Token-/Kontrasttests.
- TypeScript und Produktionsbuild bestanden.
- 100 isolierte CMS-Integrationschecks bestanden.
- ESLint: bestehende 2 React-Regelbefunde und 13 Warnungen aus dem technischen Audit; nicht durch dieses Farbsystem behoben.
- Keine neuen Bibliotheken, keine Änderungen an Originalfotos, Datenbanken, Mailversand oder Hosting.
- Browserprüfung nicht möglich: `sites-preview` meldet `preview relay unavailable`. Deshalb keine bestätigte visuelle Abnahme von Desktop, Tablet, Smartphone, Fokuszuständen oder Fotowirkung. Kontrasttests ersetzen keine vollständige Prüfung gerenderter Seiten.
- Vor Veröffentlichung weiterhin die offenen Betriebs-/Sicherheitsaufgaben aus `DEPLOYMENT_READINESS.md` beachten. Dieser Gestaltungsschritt erteilt keine Produktionsfreigabe.
