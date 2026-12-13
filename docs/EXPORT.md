# Exportprotokoll · 13. Dezember 2026

## Gesicherter Umfang

| Bestandteil | Ergebnis |
| --- | --- |
| Veröffentlichung | Version 104, erfolgreich am 11.12.2026 um 12:47 Uhr MEZ. Vollständige Commit-ID und Vergleichswerte in snapshot/release.json |
| Quellen | 273 von 273 Dateien des Git-Commits bytegenau enthalten. README und .gitignore sind zusätzlich im Original unter docs/original/ archiviert. Anwendungs- und Designcode unverändert |
| CMS | Revision 50. 5 Uhren, 3 Journalbeiträge, 5 Sammlungsobjekte, Texte, FAQ, Bildauswahl, Positionen, Preise und Einstellungen aus den veröffentlichten Seitendaten |
| CMS-Medien | 15 von 15 referenzierten und registrierten Dateien. 11 JPEG, 3 WebP, 1 PNG. Größe gegen DB geprüft. SHA-256 je Datei in snapshot/media.json |
| Öffentliche Dateien | Alle 74 ausgelieferten CSS-, JS-, MJS-, SVG- und ICO-Dateien aus public/ mit dem Originalcode verglichen. 74 identisch |
| Externe Bilder | 7 Unsplash-Motive in der verlinkten Größe plus 4 zusätzliche Hero-Auflösungen. Quellen, Dateigrößen und Prüfsummen in resources/sources.json |
| Schriften | DM Sans 400, 500, 600 und Libre Caslon Display 400 als TTF samt beiden OFL-Lizenztexten und der abgerufenen Google-Fonts-CSS |
| Qualitätsprüfung | Produktionsbuild und Typprüfung erfolgreich. 115 Einzeltests und 136 Integrationsprüfungen erfolgreich. Import in frische lokale D1- und R2-Speicher sowie erneutes Lesen erfolgreich |

## Wie die Übereinstimmung geprüft wurde

Der veröffentlichte Quellcommit wurde separat ausgecheckt und mit den vorhandenen Projektabhängigkeiten gebaut. Alle zwölf deutschen Seiten lieferten dieselben eingebetteten CMS-Daten. Der wiederhergestellte Worker erzeugte unter der bisherigen Ursprungsadresse auf diesen zwölf Pfaden bytegleiches HTML nach Ausklammerung eines vom bisherigen Auslieferungsdienst hinter dem letzten Anwendungsmodul eingefügten Laufzeitskripts. Der Vergleich verwendet SHA-256. Die Anwendung wurde dafür nicht geändert. Die zwölf englischen Routen wurden lokal auf Status 200 und Sprachkennzeichnung geprüft. Alle 15 lokal ausgelieferten Medien stimmten in Inhalt und MIME-Typ mit dem Snapshot überein. Weiterleitung und anonyme Zugriffssperren wurden getestet.

Die Vergleichswerte gelten für diesen Snapshot. Der Test ersetzt keine visuelle Prüfung sämtlicher Gerätegrößen. Die Browser-Vorschau stand nicht zur Verfügung. Ein externer Host, dessen Authentifizierung, tatsächlicher E-Mail-Versand und DNS wurden nicht eingerichtet oder getestet.

## Grenzen und ausgelassene Bestandteile

- **Privater CMS-Entwurf und interne Felder.** Der vorhandene Lesezugang lieferte die veröffentlichte Website und alle 15 Medien. Die Admin-API erlaubte keinen Zugriff auf den separaten Entwurf. Die Datenbankansicht kürzte die langen JSON-Felder. Die private Anfrage-Empfängeradresse wird vom Server aus den Seitendaten entfernt. Ob unveröffentlichte Einträge existieren, ist offen. Der Import setzt den veröffentlichten Stand auch als Anfangsentwurf. Kein vollständiger Rohdump der Produktionsdatenbank.
- **Anmeldung und sensible Daten.** Keine Zugangsdaten, Sitzungscookies, realen Benutzerkennungen der Medientabelle, Eigentümerzuordnungen, privaten Anfragen oder Browserdaten. Der vorhandene API-Zugang wurde nur lesend verwendet und weder ersetzt noch neu angelegt. Die produktive Anmeldung und die Zugriffsbeschränkung der bisherigen Plattform müssen am neuen Ziel eingerichtet werden.
- **Plattformdienste.** Keine externen Konten, Datenbank- oder Bucket-Instanzen, DNS-Einträge, Zertifikate, E-Mail-Freischaltung oder dynamischen Skripte des Auslieferungsdienstes. Kein abweichendes Zugriffsmodell eingerichtet. Die bisherige Seite enthält weiterhin ihre Hinweise auf Entwurfs- und Beispielinhalte.
- **Drittressourcen.** Die Live-Verweise auf Google Fonts und Unsplash bleiben im Code bestehen. Die zusätzlichen Dateien dienen der Sicherung. Ein Wechsel zu lokaler Auslieferung wäre eine separate Änderung. Die Anbieter können je Browser andere Formate ausliefern. Systemschriften, sämtliche möglichen CDN-Varianten und nicht hochgeladene Originale gehören nicht zum Paket. Quellen der Markenlogos in public/brand-logos/SOURCES.md, Schriftlizenzen in resources/fonts/, [Unsplash-Lizenz](https://unsplash.com/license). Rechte an eigenen Uploads und Marken wurden nicht unabhängig geklärt.
- **Lokale und historische Dateien.** Kein .git-Verzeichnis, keine früheren vollständigen Builds, node_modules, Caches oder lokalen Werkzeugzustände. Die Paketdefinition und Sperrdatei sind vorhanden. Generierte Builds entstehen mit dem dokumentierten Build-Befehl. Die Versionsliste ersetzt keine vollständige Git-Historie.
- **Keine Fernänderungen.** Der Export hat weder das GitHub-Repository noch die veröffentlichte Website oder deren CMS-Daten verändert.
