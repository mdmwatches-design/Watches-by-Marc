# Betrieb unter eigener Domain

## Was vor der Umstellung erforderlich ist

Der bestehende Worker rechnet mit einem geschützten Eingang, der Identitätsdaten liefert. Auf dem aktuellen Host ist schon die Website selbst zugriffsbeschränkt. Die Zugangseinstellungen gehören zur Plattform. Für einen Testbetrieb die neue Umgebung zunächst privat halten. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) kann nur die statischen Teile ausliefern. Die Anwendung benötigt zusätzlich serverseitige Routen, Datenhaltung und Anmeldung.

### 1. Getrennte Umgebung aufbauen

Als Beispiel eignet sich die bereits im Projekt verwendete Cloudflare-Workers-Laufzeit. Eine gleichwertige Alternative erfordert Adapter für `cloudflare:workers`, D1, R2 und die Anmeldung. Noch wurde kein Zielanbieter festgelegt.

- Aus einer frischen Kopie den lokalen Erstimport gemäß README testen. Bestehende Website und Domain während der Prüfung unverändert lassen.
- Im eigenen Hostingkonto eine neue leere D1-Datenbank und einen privaten R2-Bucket anlegen. Den Worker mit den Bindungsnamen `DB` und `BUCKET` verbinden.
- `pnpm build` erzeugt `dist/server/index.js`, die Servermodule, `dist/client/` und `dist/server/wrangler.json`. Letztere enthält lokale Platzhalter. Für das eigene Hosting eine separate Konfiguration ableiten, inklusive Modulen, Regeln, Assets, Kompatibilitätsdatum und Flag `nodejs_compat`. Workername, D1-ID, Datenbankname und Bucketname durch die eigenen Werte ersetzen. Pfade relativ zur neuen Konfigurationsdatei prüfen. Der nächste Build ersetzt generierte Dateien.
- Das Webverzeichnis für statische Dateien ist ausschließlich `dist/client/`. Der Worker muss dynamische Seiten, Medien und API-Anfragen übernehmen. Die historische `.openai/hosting.json` wird beim Build eingelesen. Die ursprüngliche Projektkennung erteilt keine Berechtigung und ist keine Konfiguration für das neue Konto.

### 2. Veröffentlichte Daten übernehmen

`node migration/restore.mjs --sql` erzeugt nur die lokale Datei `.wrangler/import-v104.sql`. Diese enthält Schema, 15 Medieneinträge und den veröffentlichten Inhalt für beide CMS-Spalten. Nur einmal in eine leere Zieldatenbank importieren. Das Schema ist bereits enthalten. Vorhandene Tabellen führen zum Abbruch. Keine bestehenden Tabellen löschen. Entwürfe mit eigenem Inhalt immer vorab separat sichern.

Jeden Eintrag aus `snapshot/media.json` in den leeren Bucket hochladen. Der lokale Pfad ist relativ zu `snapshot/`. Der Objektschlüssel ist ausschließlich die UUID aus `id`, ohne Endung oder Verzeichnis. Den HTTP-Content-Type aus `type` setzen. Die Objektdateien bleiben bytegleich. Die Datenbank enthält für die frühere Upload-Zuordnung den neutralen Wert `import-v104`. Die Tabelle `cms_owner` bleibt leer.

Die folgenden Befehle illustrieren die Zuordnung für Wrangler. Sie schreiben in ein externes Konto und gehören erst in eine ausdrücklich freigegebene, kontrollierte Zielumgebung. Die Befehle wurden nicht gegen ein externes Konto ausgeführt.

```sh
pnpm exec wrangler d1 execute DB --config wrangler.production.json --remote --file .wrangler/import-v104.sql
# Pro Medium, mit BUCKET_NAME, ID, DATEI und MIME aus den eigenen Einstellungen bzw. dem Manifest
pnpm exec wrangler r2 object put "$BUCKET_NAME/$ID" --config wrangler.production.json --remote --file "snapshot/$DATEI" --content-type "$MIME"
```

Der CMS-Export enthält eine vollständige Kopie des veröffentlichten Inhalts. Ein zusätzlicher privater Entwurf lässt sich über „Entwurf als JSON exportieren“ in der bisherigen Verwaltung sichern. Die Datei enthält das Objekt `content`, eine Revision und den Exportzeitpunkt. Sie außerhalb von Git ablegen. Vor einem separaten Import Revision, Schema und alle Medienreferenzen prüfen. Ausschließlich die Entwurfsspalte in einer Testkopie aktualisieren. Die Veröffentlichung bleibt davon getrennt.

### 3. Anmeldung und E-Mail

Vor dem ersten externen Zugriff auf allen Routen eingehende `oai-authenticated-user-*`-Header entfernen. Ausschließlich ein vertrauenswürdiger vorgeschalteter Dienst darf nach geprüfter Anmeldung ID und E-Mail setzen. Direkten Zugriff auf den ungeschützten Worker ausschließen. Alternativ die Authentifizierung in `app/chatgpt-auth.ts` in einem separaten Auftrag durch die des neuen Hosts ersetzen. Login, Logout und Weiterleitungen ebenfalls einrichten. Bei Verwendung von Cloudflare Access die [Prüfung der signierten Identität](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/) berücksichtigen.

Erst nach Absicherung `ADMIN_BOOTSTRAP_EMAIL` in der Serverumgebung setzen, mit dem vorgesehenen Konto anmelden und die Zuordnung kontrollieren. Danach den Startwert entfernen. Testen, dass fremde Konten, anonyme Besucher und manipulierte Header weder Adminrechte noch Zugriff auf Entwürfe erhalten. Die bisherige Kontobindung ist nicht portabel.

Für den E-Mail-Versand werden `RESEND_API_KEY`, `INQUIRY_FROM_EMAIL` und die Empfängeradresse im CMS benötigt. Die bisherige Website meldet keinen einsatzbereiten Versand. Ohne vollständige Konfiguration bleibt der Versand deaktiviert. Für einen späteren Test nur freigegebene Testadressen verwenden und `GET /api/inquiries` kontrollieren.

### 4. Abnahme und Rückkehr zum bisherigen Host

1. Alle Medien per SHA-256, Startseite, fünf Produktseiten, Journal mit drei Artikeln, About und Anfragen in beiden Sprachen kontrollieren. Zusätzlich Links, Filter, Galerien und das Layout gemäß DESIGN prüfen. Bei neuer Domain ändern sich absolute Artikel- und Metadaten-URLs erwartungsgemäß.
2. Entwurf, Vorschau, Veröffentlichung und Uploads in der isolierten Testumgebung prüfen. Alte und neue Inhalte bei paralleler Pflege vor dem Wechsel erneut abgleichen.
3. Erst nach Freigabe die Domain beim Zielhost hinterlegen, die vom Anbieter ausgegebenen DNS-Einträge übernehmen und HTTPS prüfen. Keine alte Umgebung löschen. Vorherigen DNS-Stand und aktuelle Daten sichern.
4. Bei Abweichungen zur bisherigen Zuordnung zurückkehren. Seit dem Wechsel entstandene Inhalte zuvor sichern. Zukünftig Versionsstände des Codes sowie zeitlich passende Sicherungen von Datenbank und Objektbestand getrennt verwalten.
