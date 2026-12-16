WERTEKOMPASS – FEEDBACK-APP / ZENTRALE SYNCHRONISATION

WAS IST NEU?
- Die iPads laden beim Start automatisch die zentrale Datei content.json.
- Ist das Internet nicht erreichbar, nutzt die App den zuletzt geladenen Stand aus dem lokalen Cache.
- Der Standort (HSS / LBS / BSH) bleibt pro Gerät gespeichert.
- Das Auge erscheint erst, wenn ein Thema vollständig angehört wurde.
- Nach 20 Sekunden Inaktivität startet die Sitzung neu und die Augen verschwinden.
- Admin-Menü: dreimal auf das Zahnrad tippen.

ZENTRALE PFLEGE AM PC
1. Die veröffentlichte App am PC öffnen.
2. Dreimal auf das Zahnrad tippen.
3. Standort wählen.
4. Texte, Bild/Piktogramm und eine MP3 pro Thema eintragen.
5. Mit „Vorschau“ prüfen.
6. „content.json herunterladen“ wählen.
7. Die heruntergeladene content.json im GitHub-Repository `wertekompass` in der App ersetzen/hochladen.
8. Nach Veröffentlichung laden die iPads beim nächsten Online-Start den neuen Stand automatisch.

WICHTIG
GitHub Pages ist eine statische Website. Die Web-App kann aus Sicherheitsgründen nicht selbst in das
GitHub-Repository schreiben. Deshalb bleibt genau ein Veröffentlichungsschritt: content.json ersetzen.
Bilder und MP3s werden in dieser Version direkt in content.json eingebettet. Dadurch muss nur eine Datei
veröffentlicht werden.

OFFLINE
Die App selbst wird über einen Service Worker zwischengespeichert. Die zuletzt erfolgreich geladene
content.json wird zusätzlich in IndexedDB gespeichert. Damit funktioniert der letzte Stand auch ohne WLAN.

DATEIEN FÜR GITHUB PAGES
- index.html
- content.json
- sw.js
- manifest.webmanifest

Repo: `wertekompass` (bestehendes GitHub-Pages-Projekt)


KORREKTUR V4
- Änderungen im Admin-Bereich werden automatisch lokal als Entwurf gespeichert.
- Zusätzlich gibt es den Button „Entwurf speichern“.
- Beim Schließen des Admin-Bereichs wird der Entwurf automatisch gespeichert.
- Ein gespeicherter Entwurf ist noch NICHT veröffentlicht.
- Veröffentlicht wird weiterhin durch „content.json herunterladen“ und Ersetzen der Datei im GitHub-Ordner feedback.


KORREKTUR V5
- Ein gespeicherter Entwurf wird auf dem Gerät, auf dem er erstellt wurde, sofort auf der Startseite angezeigt.
- Der Entwurf bleibt auch nach Neuladen lokal sichtbar, solange die zentrale Version nicht geändert wurde.
- Andere Geräte/iPads sehen weiterhin erst die veröffentlichte content.json.
- Nach Veröffentlichung einer neuen content.json fällt die lokale Entwurfsansicht automatisch auf den neuen zentralen Stand zurück.


KORREKTUR V6
- Auf der Startseite steht sichtbar „App V6“.
- „Speichern & Startseite“ speichert den lokalen Entwurf und zeigt ihn sofort.
- HTML wird vom Service Worker künftig zuerst aus dem Netz geladen, damit Updates nicht in Safari hängen bleiben.
