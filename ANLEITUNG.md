# Euro ⇄ Kronen Rechner – Anleitung zur App-Installation

## Was du hast
Eine fertige Web-App (PWA) im Ordner `euro-dkk-rechner/`:
- `index.html` – die App selbst
- `manifest.json` – App-Infos (Name, Icon, Farben)
- `sw.js` – ermöglicht Offline-Nutzung mit letztem gespeicherten Kurs
- `icon-192.png` / `icon-512.png` – App-Icons

Sie zeigt **1 EUR = X DKK** live von der Europäischen Zentralbank (über frankfurter.app, kostenlos, ohne Anmeldung) und rechnet in beide Richtungen um.

---

## Weg 1: Schnellster Weg – ohne APK (empfohlen zum Start)

1. Lade den Ordner `euro-dkk-rechner` z. B. zu **GitHub Pages** hoch (so wie deine bisherigen Tools, Repo z. B. `eur-dkk-rechner`).
2. Öffne die GitHub-Pages-URL auf deinem Samsung Galaxy Z Fold 7 im Chrome-Browser.
3. Tippe oben rechts auf die drei Punkte → **„App installieren"** bzw. **„Zum Startbildschirm hinzufügen"**.
4. Fertig – die App erscheint wie eine normale App auf dem Homescreen, läuft im Vollbild, auch offline mit dem letzten geladenen Kurs.

Das ist technisch bereits eine "Android-App" (PWA) – ohne Play Store, ohne APK, ohne Android Studio.

---

## Weg 2: Echte APK-Datei mit PWABuilder (kein Code nötig)

Falls du eine installierbare `.apk`-Datei möchtest (z. B. zum Weitergeben):

1. Gehe auf **https://www.pwabuilder.com**
2. Gib die URL deiner gehosteten App ein (z. B. `https://deinname.github.io/eur-dkk-rechner/`)
3. Klicke **„Start"** – PWABuilder prüft die App automatisch
4. Klicke auf **„Package for stores"** → **Android**
5. Lade das fertige Paket herunter (enthält eine `.apk`-Datei)
6. Übertrage die `.apk` auf dein Handy (z. B. per USB, E-Mail oder Cloud)
7. Tippe die Datei an → ggf. „Installation aus unbekannten Quellen erlauben" bestätigen → Installieren

**Voraussetzung:** Die App muss online erreichbar sein (Schritt: GitHub Pages, wie bei deinen anderen Projekten).

---

## Hinweise zur Kursquelle

- Quelle: **frankfurter.app** (Europäische Zentralbank, EZB-Referenzkurse)
- Aktualisierung: werktags ca. 16:00 Uhr (MEZ)
- Keine Anmeldung, kein API-Key nötig, kostenlos und werbefrei
- Bei fehlender Internetverbindung zeigt die App den letzten gespeicherten Kurs mit Hinweis zum Alter

---

## Erweiterung: Weitere Währungen

Du hast bei der Planung „weitere Währungen optional hinzufügbar" gewählt. In der App ist dazu bereits ein Auswahlbereich mit USD, GBP, CHF, SEK, NOK, PLN, CZK vorbereitet (Chips zum Antippen). Die Kursdaten dafür werden bereits mitgeladen.

**Aktuell zeigt die Auswahl nur einen Hinweis** – die vollständige Umrechnungsanzeige für eine zweite Wahlwährung (als drittes Eingabefeld) ist der nächste sinnvolle Ausbauschritt. Sag einfach Bescheid, wenn du das umgesetzt haben möchtest – dann baue ich ein drittes Eingabefeld ein, das sich automatisch mit umrechnet.

---

## Anpassungen, die ich dir noch einbauen kann (auf Wunsch)
- Drittes Eingabefeld für eine frei wählbare Zweitwährung (live mitrechnend)
- Verlauf der letzten Umrechnungen
- Eigener/manueller Wechselkurs zum Vergleich mit dem Bankkurs
- Push-Benachrichtigung bei bestimmten Kursschwellen (technisch aufwendiger)
