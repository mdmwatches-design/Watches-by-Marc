# Verbindliche Projektregeln für Watches by Marc

Diese Regeln gelten für das gesamte Repository. Vor jeder Änderung README.md, DESIGN.md, CHANGELOG.md und die betroffenen Originaldateien lesen. Die freigegebene Ausgangsbasis ist Version 104. Bei späteren Aufträgen den aktuellen freigegebenen Git-Stand berücksichtigen.

1. Nur die ausdrücklich beauftragten Änderungen umsetzen. Ohne Gestaltungsauftrag bleiben Farben, Schriften, Logos, Wortlaut, Bildausschnitte, Abstände, Animationen, Karten, Reihenfolge und mobile Navigation unverändert. Historische Entwürfe nicht aktivieren.
2. Bestehende Änderungen anderer Personen erhalten. Für Watches by Marc gilt der Ablauf in Abschnitt 11. Einen zusätzlichen Branch nur auf ausdrücklichen Wunsch anlegen. Keine erzwungenen Pushes, automatischen Veröffentlichungen, Domainänderungen oder Schreibzugriffe auf Produktionsdaten ohne konkreten Auftrag.
3. Vor Änderungen am Frontend die CSS-Reihenfolge in app/site-response.ts sowie die zugehörigen Komponenten prüfen. Gemeinsame Farbrollen und die Bildlogik verwenden. Keine parallele zweite Implementierung hinzufügen. Desktop, Tablet, Smartphone, Tastatur und Touch berücksichtigen.
4. Texte im CMS und in den Sprachmodulen pflegen. Deutsch und Englisch gemeinsam prüfen. IDs, Slugs, gespeicherte Links, Preisangaben, Artikelbeziehungen und Bildschlüssel erhalten. Keine Produkte, Verfügbarkeit, Preise oder redaktionellen Aussagen erfinden.
5. Veröffentlichte Daten und Entwürfe getrennt halten. Fotos nie ohne Auftrag ersetzen, zuschneiden, komprimieren oder umbenennen. Bei Schemaänderungen Migration, Sicherung und Wiederherstellung planen. Niemals den Erstimport gegen einen bestehenden Datenbestand ausführen.
6. Keine echten Schlüssel, Kontobindungen, Entwurfsdateien, Anfrageinhalte oder privaten Daten in Git, Logs oder Testdaten aufnehmen. Authentifizierung, Eigentümerprüfung, Herkunftsprüfung, Uploadgrenzen und Zugriff auf private Medien erhalten. Keine vom Browser gelieferten Identitätsheader als Anmeldung akzeptieren.
7. Keine Paketupdates oder Änderungen am Lockfile ohne sachlichen Bezug zum Auftrag. Lokale Zustände und generierte Builds aus Git heraushalten. Die ursprüngliche Projektkennung ist kein Auftrag zum Deployment.
8. Vor Abschluss Unit-Tests, Typprüfung, Build und CMS-Integration gemäß README ausführen. Für den unveränderten Export zusätzlich migration/verify.mjs ausführen. Bei beabsichtigten Änderungen die Abweichungen zur Referenz dokumentieren. Historische Prüfsummen niemals zum Bestehen eines Tests umschreiben.
9. Betroffene Ansichten und Interaktionen nach der Abnahmematrix aus DESIGN.md prüfen. Bei fehlendem Browserzugriff die Lücke nennen. Keine vollständige Geräteabdeckung behaupten, wenn nur Code oder HTML geprüft wurden.
10. CHANGELOG.md mit den tatsächlichen Änderungen ergänzen. README bei Betriebsänderungen und DESIGN bei freigegebenen Designänderungen aktualisieren. Abschließend geänderte Dateien, Testergebnisse, offene Risiken und erforderliche Konfigurationen benennen.

## 11. Website und GitHub nach jeder freigegebenen Änderung abgleichen

1. Zunächst den aktiven Stand der bestehenden Website und den aktuellen Commit auf `mdmwatches-design/Watches-by-Marc` im Branch `main` ermitteln. Unabhängige Änderungen und Zugriffsrechte erhalten.
2. Die beauftragte Änderung zuerst an der Website bearbeiten und testen. Die Freigabe zur Aktivierung beachten. Einen reinen Entwurf oder eine HTML-Vorschau nicht als aktiven Stand sichern.
3. Nach der Aktivierung die tatsächlich aktive Version prüfen. Im selben Auftrag deren Quellcode, statische Medien, Tests und Konfiguration mit `main` abgleichen. Auch die seit dem letzten Abgleich ausgelassenen Änderungen berücksichtigen. Keine neue Website und kein zusätzliches Repository anlegen. Nur bei Abweichungen einen regulären Commit auf `main` erstellen. Keine fremden Änderungen überschreiben. Bei Konflikten oder Branchschutz anhalten und die offene Differenz benennen.
4. Übertragbare Laufzeitdateien bytegenau prüfen. GitHub-spezifische Betriebsdateien erhalten. Versionsnummer, Sites-Commit und Prüfungen in CHANGELOG.md dokumentieren. README.md und DESIGN.md bei Bedarf aktualisieren. CMS-Daten und dynamische Medien sind ein separater Sicherungsvorgang. Keine Zugangsdaten, Anfragen, privaten Entwürfe oder lokalen Zustände übertragen.
5. Den aktualisierten GitHub-Stand erneut abrufen. Den Abschluss mit aktiver Website-Version, GitHub-Commit oder bereits identischem Stand und etwaigen Lücken melden. Eine fehlgeschlagene Übertragung ausdrücklich als offen kennzeichnen. Diese Regel beschreibt einen Arbeitsschritt und richtet keinen Hintergrunddienst ein.

### In einem anderen Chat fortsetzen

Vor dem Bearbeiten prüfen, ob der Chat sowohl auf die bestehende Website in ChatGPT Sites als auch auf GitHub zugreifen kann. Die Projektkennung in `.openai/hosting.json` dient der Zuordnung. Sie erteilt keine Berechtigung. Wenn eine Änderung bereits in `main` liegt, sie mit der zuletzt aktivierten Version abgleichen und nur die beauftragten Änderungen übernehmen.

Falls der Zugriff auf Sites fehlt, den offenen Stand mit Commit und betroffenen Dateien benennen. Für die Fortsetzung in ChatGPT unter Sites die bestehende Website „Atelier Zeit — Uhren & andere Obsessionen“ über das Stiftsymbol öffnen. Keine Ersatzwebsite anlegen und keine Zugriffsrechte ändern. Eine Veröffentlichung erst nach Prüfung der aktiven Version bestätigen.


## Journal – verbindlich ab V163

`docs/editorial-policy.md` ist vor jeder Artikelbearbeitung zu lesen und anzuwenden. Genau ein Titelbild, keine eingebetteten Zusatzbilder. Bildrechte vor jeder Auswahl oder Änderung einzeln prüfen (Originalquelle, Rechteinhaber, Nutzungsumfang und ggf. Pflichtnachweis), Prüfung verbindlich im CMS dokumentieren und bestätigen; keine ungeklärten Fotos übernehmen. Die CSS-Typografie und das responsive Artikellayout zentral pflegen. Ohne Rechtebestätigung nur die eigenen Ersatzmotive verwenden. Keine anderen Seiten, Produktdaten, oder Editorialtexte ohne Auftrag verändern.
