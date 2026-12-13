# Das Uhrenkabinett

Die bestehenden `objects` bleiben vollständig erhalten. `cabinet: true` kennzeichnet ein Uhrenporträt; andere Objekte bleiben im Verwaltungsarchiv. Keine automatische Umdeutung bisheriger Fotos oder Texte. Es gibt keine Kopien von Boutique-Produkten. Redaktionelle Felder verwenden `brand`, `model`, `reference`, `editorialIntro`, `text`, `facts`, `images` und die optionalen ID-Verknüpfungen `relatedArticleIds` / `relatedProductIds` des vorhandenen Modells.

## Daten und Veröffentlichung

In „Uhrenkabinett & Archiv“ neu anlegen oder bewusst einen bisherigen Eintrag als Kabinett kennzeichnen. Hersteller, Modell, Epoche, Porträt und mindestens ein beschriebenes Bild sind zum Veröffentlichen erforderlich. Das erste Foto ist das Titelbild; die Karte verwendet 4:3. Foto-Zuschnitt und Motivposition sind pro Bild einstellbar. Bestehende Bild-URLs und Metadaten bleiben unverändert.

## Neuheiten und Epochen

`eraCategory` ist die redaktionelle historische Einordnung (Vintage, Neo-Vintage oder Zeitgenössisch). Historische Epochen bleiben erhalten; neue Varianten einer historischen Modellfamilie werden als Zeitgenössisch erfasst. `originalModelLaunchYear` beschreibt getrennt die Modellfamilie und bestimmt niemals die Neuheitenfrist.

Bei zeitgenössischen Varianten wird „Neuheiten“ aus `releaseDate` ausschließlich mit `datePrecision: day` berechnet. Veröffentlichungs- und Eintragszeitpunkte spielen keine Rolle. Die Uhr ist vom Erscheinungstag bis einschließlich des ersten kalendarischen Jahrestags eine Neuheit. Der 29. Februar hat im nichtschaltenden Folgejahr seinen Jahrestag am 28. Februar. Danach ist die sichtbare Kategorie automatisch Zeitgenössisch. Fehlende, ungültige, zukünftige, monats- oder jahresgenaue Angaben lösen keine Neuheit aus. Independent Watchmaking bleibt ein unabhängiges Merkmal.

Server und Browser verwenden dieselbe Funktion und die Zeitzone Europe/Berlin. Seiten werden dynamisch mit Cache-Control: no-store gerendert. Ein einmaliger, jeweils neu geplanter Timer bis zum nächsten Berliner Tageswechsel berücksichtigt auch Sommerzeit; Sichtbarkeitswechsel, Fokus und Wiederaufnahme aktualisieren den Zustand. Timer, Listener und ResizeObserver werden beim Abbau entfernt.

## Navigation und Verbindungen

Native horizontale Galerie ohne automatische Bewegung oder Maus-Randscrollen. Pfeile, Pfeiltasten, Pos1 und Ende; Scroll Snap, versteckte Scrollbar, proportionaler Fortschritt. Alle sechs Kategorien bleiben mit Trefferzahlen sichtbar; leere Filter zeigen einen echten Leerzustand. Nummern bleiben auf die kuratierte Gesamtreihenfolge bezogen. Standardreihenfolge: optionale featuredOrder, Erstellungsdatum, stabile ID.

Porträts unter /kabinett/:slug bzw. :id. Journal- und Boutique-Verbindungen sind explizit; Boutique-Verweise berücksichtigen nur veröffentlichte, nicht verkaufte Angebote. Keine Preise oder Verkaufs-Badges im Kabinett.

## Prüfung

`node --test tests/cabinet.test.mjs` prüft Stichtage, Berliner Mitternacht, Schaltjahre, 30 Einträge, Filter und Datenintegrität. `/admin/cabinet-check` ist nur für den Eigentümer zugänglich und testet isolierte Beispiele in 1440/900/390 Pixeln, Navigation und Fortschritt; keine CMS-Schreibzugriffe. Reale Touch-Hardware wird damit nicht simuliert.
