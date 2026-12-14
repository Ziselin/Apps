# Kommentardienst für den Regierungsmonitor

Der öffentlich erreichbare Worker nimmt Kommentare an und liefert freigegebene Beiträge aus. In `/admin` sieht die Redaktion Einreichungen, gibt sie frei oder blendet sie aus. Die Einreichung speichert keinen Namen, keine E-Mail-Adresse und keine unveränderte IP-Adresse. Ein täglich wechselnder, geschützter Prüfwert begrenzt Einreichungen und wird am Folgetag von den Kommentaren getrennt.

Mecklenburg-Vorpommern und Sachsen-Anhalt verwenden den Worker `regierungsmonitor-kommentare.ziselin.workers.dev` mit der D1-Datenbank `regierungsmonitor-kommentare` in EU-Jurisdiktion. Auf der gemeinsamen Admin-Seite lässt sich jeder Kommentarstatus zusätzlich nach Bundesland filtern.

## Einrichten

Die Befehle laufen aus diesem Verzeichnis. Die Konto- und Datenbankverwaltung erfordert eine Cloudflare-Anmeldung.

1. Mit `npx wrangler login` anmelden. Die D1-Datenbank mit `npx wrangler d1 create regierungsmonitor-kommentare --jurisdiction eu` erstellen. Die ausgegebene ID in einer Kopie von `wrangler.toml` namens `wrangler.local.toml` eintragen.
2. Mit `npx wrangler d1 migrations apply DB --remote --config wrangler.local.toml` die Tabellen anlegen. Den Worker mit `npx wrangler deploy --config wrangler.local.toml` veröffentlichen.
3. Für den Admin-Zugang `ADMIN_EMAIL` auf die Konto-E-Mail setzen. Für den Passwortzugang ein zufälliges Passwort mit 32 Byte erzeugen und seinen kleingeschriebenen SHA-256-Hexwert als `ADMIN_PASSWORD_SHA256` speichern. Das Passwort selbst bleibt bei der Redaktion. Alternativ eine Cloudflare-Access-Anwendung für den Worker-Pfad `/admin*` mit Richtlinie für diese eine E-Mail einrichten und den Audience-Wert als `ACCESS_AUDIENCE` setzen. Diese Einstellung schaltet den Passwortzugang ab.
4. Ein separates zufälliges Geheimnis für `COMMENT_RATE_SECRET` erzeugen. Alle Werte als Worker-Secrets hinterlegen, beispielsweise im Dashboard oder über `npx wrangler secret put NAME --config wrangler.local.toml`.
5. Den Admin-Zugriff mit und ohne Anmeldung, eine Einreichung und deren Freigabe am Worker prüfen. Die HTTPS-Adresse des Endpunkts `/api/comments` dann in den Länderansichten beim Meta-Eintrag `comments-api` eintragen. Ohne diesen Eintrag bleibt die Kommentarfunktion in der jeweiligen Oberfläche deaktiviert.

Beim Passwortzugang prüft der Worker bei jedem Admin-Aufruf die hinterlegte E-Mail und den Passwort-Hash über HTTPS. Bei aktiviertem Cloudflare Access prüft er stattdessen die Access-Anwendung und die E-Mail-Adresse. Der Endpunkt `/api/comments` bleibt öffentlich. Die GitHub-Pages-Adresse des Monitors bleibt bestehen.

## Lokal prüfen

`node register.mjs` übernimmt die zulässigen IDs aus beiden Registern. `node --test worker.test.mjs` prüft die Veröffentlichungssperre, Länderfilter und Moderation in einer lokalen SQLite-Datenbank. Wrangler führt die Registererzeugung beim Build aus.
