# Landingpage — Hero auf Basis von Version 75

8. Dezember 2026. Entwurf, nicht veröffentlicht.

Die Basis wurde ausdrücklich auf den Source-Stand der Version 75 zurückgeführt. Spätere Versionen bleiben in der Versionshistorie erhalten. Darauf werden nur Hero, mobile Navigation und zugehörige Textverwaltung geändert.

- Vollflächige Bildbühne; mobil höhere Bildfläche und Texte im unteren Bereich.
- Bis zu drei unterschiedliche Originalmotive: vorhandenes Startseitenbild plus Titelbilder sichtbarer, nicht verkaufter Uhren. Keine Bilder aus der fremden Referenz übernommen.
- Eigener Titel, Kurztext und Button je Slide; unter Verwaltung → Seitentexte → Startseite · Einstieg bearbeitbar. Leere Overrides verwenden den bestehenden Bild-/Produkttext.
- Die alte Headline „Eine Frage des Charakters“ wird nicht mehr gerendert. Gespeicherte Alttexte bleiben im Datenbestand erhalten.
- Sieben Sekunden Bildwechsel, manuelle Navigation, Pause, Touch-Swipe, inaktive Slides inert. Keine automatische Bewegung bei prefers-reduced-motion; Pause bei Fokus, Hover, unsichtbarem Tab oder außerhalb des Viewports. Cleanup bei Seitenwechsel.
- Vier direkte mobile Navigationslinks in einer Zeile; About nutzt mobil die kurze sichtbare Bezeichnung „About“ mit vollständigem zugänglichem Namen. Kein Hamburger-Menü. Bei Textvergrößerung oder längeren individuellen Labels bleibt die Zeile horizontal scrollbar.
- Keine Veränderungen an Produktdaten, Preisen, Fotos oder Datenbankstruktur.

## Prüfung

104 Node-Tests bestanden. 112 isolierte CMS-Integrationstests bestanden. TypeScript-Prüfung, Produktionsbuild und git diff --check erfolgreich.

Die Browser-Vorschau konnte nicht gestartet werden: `preview relay unavailable: No such file or directory (os error 2)`. Tatsächliche Bildausschnitte, Textkontraste auf jedem Foto und iPhone-/iPad-Layout sind deshalb visuell noch nicht abgenommen. Keine Browserprüfung behauptet.
