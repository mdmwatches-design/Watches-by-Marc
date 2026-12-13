# About-Intro: Micro-Tapisserie

Stand 8. Dezember 2026. Nur Entwurf; keine Veröffentlichung.

## Umsetzung

Die ursprüngliche Designstudio-Datei/SVG ist im vorhandenen Projekt nicht verfügbar. Deshalb wurde eine eigenständige Geometrie erstellt, keine exakte Reproduktion eines fremden Zifferblatts. `public/ornaments/micro-stone.svg` definiert eine 42×42-Kachel mit 4×4 Mikroelementen und flachen Licht-/Schattenkanten ohne Filter oder Animation im SVG. Die Farben entsprechen der gewünschten Stone-/Porcelain-Palette.

`public/about-tapisserie.css` wird nur auf der About-Seite geladen. Alle Regeln betreffen ausschließlich `.mdm-about > .mdm-about-intro` und deren dekorative Ebenen. Bestehende Texte, Typografie, Padding, Navigation und weitere Abschnitte bleiben erhalten. Es gibt keine Datenmigration oder neue JavaScript-Abhängigkeit.

- `--motif-opacity: .86`, `--tile: 42px` sind lokal konfigurierbar.
- `::before` wiederholt das SVG in natürlicher Kachelgröße; eine radiale CSS-Maske blendet das Ornament vom rechten Schwerpunkt weich aus.
- `::after` verbindet die Musterfläche mit einer Porcelain-Aufhellung auf der Textseite.
- Zusätzliche unscharfe Pseudoebenen hinter den tatsächlichen Textblöcken schützen auch mehrzeiligen oder vergrößerten Text. `width:fit-content` beschränkt diese Aufhellung auf den Textbereich; die vorhandenen Maximalbreiten bleiben bestehen.
- Sämtliche Ebenen sind nicht-interaktiv (`pointer-events:none`), ohne semantischen Inhalt und innerhalb der isolierten Intro-Sektion begrenzt.
- Tablet und Smartphone verwenden eigene radiale Positionen. Mobil beträgt die Ausgangsdeckkraft zusätzlich nur 48 % der 86 %. Keine Skalierung eines Desktop-Screenshots und kein `background-size:cover`.
- In Forced-Colors-Ansichten wird die Dekoration ausgeblendet.

## Prüfung und Grenzen

104 vorhandene automatisierte Tests, TypeScript und Produktionsbuild erfolgreich; `git diff --check` ohne Befund. Source-Diff: nur bedingter Stylesheet-Import, neue Intro-CSS, SVG und diese Review-Dateien. Keine Änderung des About-Templates oder anderer Inhalte.

Die Textfarben der derzeit veröffentlichten Basis bleiben erhalten: Haupttext #192A33 auf Porcelain 13,45:1; Nebenfarbe #4F5C63 auf Porcelain 6,28:1 und auf Limestone 5,65:1. Die 98%-Textschutzebene nimmt das Ornament unmittelbar hinter Zeichen zurück. Diese Berechnung ersetzt keine visuelle Prüfung aller Texte über dem gerenderten Muster.

Die Browser-Vorschau ist blockiert: `preview relay unavailable: No such file or directory (os error 2)`. Daher keine tatsächliche Browserabnahme bei 320, 390, 768, 1024, 1440, 1920 oder 2560 px und keine echten Screenshots. Kachelnähte, tatsächliche Textumbrüche und Safari-Maskenrendering sind visuell noch zu prüfen.

## Lokale Vergleichsansicht

`about-tapisserie.html` ist eine eigenständige, herunterladbare HTML-Datei mit den tatsächlichen Komponentenstyles, einem Vorher-/Nachher-Vergleich, auswählbaren Viewportbreiten, vergrößerter Grundschrift und vierfachem Ornamentausschnitt. Sie enthält nur den Introbereich mit Texten aus der bereitgestellten Referenz. Die vorhandenen Google Fonts werden bei Internetverbindung geladen. Es handelt sich nicht um ein Bild oder einen Browser-Testnachweis.
