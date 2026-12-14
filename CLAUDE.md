# iban-pruefung

Grundlage für alle Arbeiten an der IBAN-Prüfung:

- `docs/iban-spezifikation.md` – Aufbau, Notation, Prüfalgorithmus (MOD 97-10), Grenzen, Datenherkunft. Zuerst lesen.
- `spec/iban-registry.json` – Länge, Struktur, Regex und Feldpositionen je IBAN-Präfix. Länderdaten nicht aus dem Gedächtnis ergänzen, sondern hieraus lesen.
- `spec/test-vectors.json` – gültige und ungültige IBANs; jede Implementierung muss sie bestehen.
- `spec/test-ibans.json` – die IBANs, mit denen die Weboberfläche von Hand durchgespielt wurde, mit erwartetem Ergebnis; enthält auch Fälle für den Schritt „Bank“ (Stand der Bankdaten steht in der Datei). Von Hand gepflegt; neue Browser-Testfälle hier ergänzen.
- `spec/sources/iban-registry.txt` – Originaldatei der SWIFT IBAN Registry (Windows-1252, nicht umkodieren oder von Hand ändern).
- `python3 scripts/build_registry.py` – erzeugt beide JSON-Dateien aus der Originaldatei und prüft die Testvektoren (nur Standardbibliothek). JSON-Dateien nicht von Hand ändern, außer `invalid` in den Testvektoren.

README in zwei Sprachen:

- `README.md` (Deutsch) und `README.en.md` (Englisch) müssen immer gleichzeitig gepflegt werden: Jede Änderung an einer der beiden wird im selben Commit in der anderen nachgezogen, mit gleichem Aufbau, gleichen Links und gleichen Code-Stellen. Nie nur eine Fassung ändern. Bei Abweichungen gilt die deutsche Fassung. In der englischen Fassung bleiben Code, URLs, Pfade und Dateinamen unverändert. `web/readme.test.mjs` prüft den Gleichlauf des Aufbaus (für README und Änderungsprotokoll); die Übersetzung selbst muss von Hand stimmen.
- `.github/workflows/pruefen.yml` läuft bei jedem Pull Request: Er schlägt fehl, wenn von README oder Änderungsprotokoll nur eine Sprachfassung geändert wurde, und führt alle Tests unter `web/` aus.

Änderungsprotokoll:

- `CHANGELOG.md` (Deutsch) und `CHANGELOG.en.md` (Englisch), verlinkt in der Fußzeile der Seite. **Jede Änderung, die in einen Pull Request geht, bekommt dort einen Eintrag, im selben Pull Request und in beiden Fassungen.** Für die Fassungen gilt dieselbe Regel wie bei der README (gemeinsam ändern, gleicher Aufbau, Deutsch hat Vorrang).
- Aufbau: je Tag eine Überschrift (`## 30. November 2026` bzw. `## 30 November 2026`), neueste zuerst; darunter je Änderung ein Punkt in verständlicher Sprache, was sich für Nutzer der Seite ändert, am Ende die Nummer des Pull Requests als Link. Neue Einträge kommen oben in den Abschnitt des Tages; gibt es den Tag noch nicht, einen neuen Abschnitt ganz oben anlegen. Reine Fehlerkorrekturen an noch nicht veröffentlichten Änderungen brauchen keinen eigenen Eintrag.
- Die Nummer des Pull Requests steht erst nach dem Anlegen fest: Eintrag mit der erwarteten Nummer schreiben, nach dem Anlegen prüfen und bei Abweichung korrigieren.

Weboberfläche (statisch, für GitHub Pages aus dem Repo-Wurzelverzeichnis, ohne Build):

- Adressen: Die Seite läuft unter `https://iban-pruefung.wendel.co.at/` (Datei `CNAME`, nicht löschen oder ändern), das BIC-Verzeichnis unter `https://bic-verzeichnis.wendel.co.at/`. Überall diese Adressen verwenden, nie `alexanderwendel8.github.io`: Die alten Adressen leiten nur um, und Abrufe aus dem Browser (API, `laender.json`) scheitern an der Umleitung.

- `index.html`, `web/app.js`, `web/style.css` – Oberfläche; lädt `spec/iban-registry.json` zur Laufzeit. Äußere Breite wie im BIC-Verzeichnis (1100px, Menü, Inhalt und Fußzeile bündig; Eingabe und Ergebnis bleiben 40rem schmal). Kopfband mit Überschrift und Unterzeile sowie Größe und Abstände der Überschrift ebenfalls wie im BIC-Verzeichnis. Die Fußzeile ist wie im BIC-Verzeichnis aufgebaut (Band „Quellen und rechtliche Hinweise“, darunter die Projektzeile); dort steht auch die Pflicht-Quellenangabe zu den angezeigten Bankdaten.
- `web/favicon.svg` – Favicon (blaues Feld mit Haken, im Stil des BIC-Verzeichnisses).
- `web/vorschau.png` – Vorschaubild (1200 × 630), das Dienste beim Teilen des Links zeigen; eingebunden über die Open-Graph-Angaben im Kopf von `index.html` (Adressen dort immer vollständig mit `https://`). Vorlage ist `web/vorschau.html`, neu erzeugen mit `node scripts/vorschau_erzeugen.mjs` (braucht Playwright). Ändern sich Titel, Unterzeile, Zeichen oder Prüfschritte, Vorlage, Bild und Angaben gemeinsam nachziehen.
- `web/flaggen/` – Flaggen aller IBAN-Länder als SVG aus flag-icons 7.6.0 (MIT, dieselbe Quelle wie im BIC-Verzeichnis), unverändert; angezeigt in der Zeile „Land“. Neues Land: siehe `web/flaggen/README.md`.
- `web/menue.js` – Menü ganz oben. Inhalt (`EINTRAEGE`, je Eintrag mit dem Favicon der Seite als ausgeschriebenes SVG) und Aussehen (`AUSSEHEN`) stehen nur in dieser Datei; sie ist der Master, das BIC-Verzeichnis lädt sie direkt von der veröffentlichten Seite. Ändert sich `web/favicon.svg` oder das Logo des BIC-Verzeichnisses, das Zeichen im Eintrag nachziehen; sie bringt ihr eigenes CSS mit und lässt sich auch von anderen Seiten einbinden. Menü nicht in `index.html` oder `style.css` ändern.
- `web/wiederholen.js` – lädt Länderliste und Quellen des Bankverzeichnisses mit Wiederholung nach Fehlschlägen (Pausen in `PAUSEN`).
- `web/pruefung.js` – Prüflogik ohne DOM. Die Prüfung läuft als Liste `SCHRITTE` der Reihe nach; ein neuer Prüfschritt ist ein weiterer Eintrag dort, die Oberfläche zeigt ihn automatisch an.
- `web/bank.js` – vierter Prüfschritt „Bank“: schlägt die Bankleitzahl im BIC-Verzeichnis nach (API von `alexanderwendel8/bic-verzeichnis`; welche Länder es gibt, sagt deren `index.json`, derzeit 34). Schlüssel ist die Bankkennung aus der Registry, nur in Ungarn der achtstellige Filialcode (`bankschluessel`). Die API verlangt sichtbare Quellenangaben: Wortlaut und Links kommen aus `laender.json` der Verzeichnis-Webseite und stehen in der Fußzeile unter „Quelle der angezeigten Daten“, für BICs aus IT, ES, FR zusätzlich der SWIFT-Hinweis. Unbekannte oder entfernte Bankleitzahl macht die IBAN ungültig, aber nur in Ländern, die in `VOLLSTAENDIG` in `bank.js` stehen (amtliche, vollständige Liste). In allen anderen (abgeleitete Daten wie NL, IE, MT, BG, GR, PT; RO; MC, weil Filialen französischer Banken dort französische Codes nutzen; SM, AD und VA, weil die Listen von Hand gepflegt sind; MD und ME, weil nur Banken geführt werden, nicht Staatskasse und Zahlungsdienstleister; jedes neue Land) bleibt eine unbekannte Bankleitzahl gültig, mit Hinweis. Kommen Länder dazu, im README von `bic-verzeichnis` nachlesen, ob die Quelle vollständig ist und welchen Schlüssel sie führt, und sie erst dann in `VOLLSTAENDIG` eintragen; für Länder ohne Verzeichnis entfällt der Schritt. Er läuft asynchron in `web/app.js` nach den Schritten aus `pruefung.js`. Nur Land und Bankleitzahl gehen ins Netz, nie die ganze IBAN.
- `spec/test-vectors.json` gilt für die Formatprüfung (`pruefung.js`); manche offiziellen Beispiel-IBANs (z. B. Österreich) bestehen sie, scheitern aber am Schritt „Bank“, weil ihre Bankleitzahl erfunden ist.
- `node --test web/*.test.mjs` – prüft die Logik gegen `spec/test-vectors.json` und die Bankabfrage ohne Netz.
- Lokal ansehen: `python3 -m http.server` im Wurzelverzeichnis (Module und `fetch` brauchen HTTP, `file://` reicht nicht).
