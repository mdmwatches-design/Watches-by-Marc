# Responsive Boutique

Das responsive Layout bleibt erhalten: eine Karte bei sehr wenig Platz, zwei kompakte Karten ab 328 px Containerbreite, zwei großzügige ab 620 px, drei ab 900 px und vier ab 1320 px. Design-Tokens, Fotografien, Filter und Sortierung bleiben unverändert.

„Details ansehen“ ist auf jeder Karte ein normaler Link zur separaten Produktdetailseite. Es gibt keine Inline-Detailkarte unter der Produktreihe. Auf kompakten Karten ist die Geschichte auf der Produktseite erreichbar; auf großen Karten bleibt der manuelle Flip zusätzlich erhalten.

Die Umsetzung liegt in `public/catalog-responsive.css`, `public/catalog-ui.mjs` und der bestehenden Kartenkomponente `public/boutique.mjs`. Die entfernte Inline-Reihenberechnung und ihre Tests wurden ebenfalls entfernt. Der Browser-Prüfablauf in `public/boutique-check.mjs` prüft jetzt Produktlinks statt Inline-Details.

Browserprüfung: Die Vorschau war zuletzt wegen „preview relay unavailable“ nicht erreichbar. Reale Touch-Tests bleiben offen. Originalbilder bleiben unverändert; es wurde keine neue Bildvarianten-Pipeline hinzugefügt.
