Deutsch · [English](CHANGELOG.en.md)

# Änderungsprotokoll

Alle Änderungen an der [IBAN-Prüfung](https://iban-pruefung.wendel.co.at/), nach Datum, die neuesten zuerst. Die Nummern verweisen auf die Pull Requests.

Dieses Protokoll gibt es auf Deutsch (`CHANGELOG.md`) und Englisch (`CHANGELOG.en.md`). Beide werden immer gemeinsam geändert; bei Abweichungen gilt die deutsche Fassung.

## 15. Dezember 2026

- Das Menü hat einen dritten Eintrag: die BIC-Prüfung unter `bic-pruefung.wendel.co.at`. Auf dem Handy rückt es zusammen und bleibt einzeilig. ([#30](https://github.com/alexanderwendel8/iban-pruefung/pull/30))

## 14. Dezember 2026

- Die Seite läuft unter der eigenen Domain `iban-pruefung.wendel.co.at`; alle Adressen sind umgestellt. Damit funktioniert die Bankprüfung wieder, die seit dem Umzug der Domains das BIC-Verzeichnis nicht erreicht hat. ([#29](https://github.com/alexanderwendel8/iban-pruefung/pull/29))

## 3. Dezember 2026

- Bankprüfung für die Ukraine: Die Bank wird mit ukrainischem und englischem Namen angezeigt; eine unbekannte Bankleitzahl macht die IBAN ungültig. ([#28](https://github.com/alexanderwendel8/iban-pruefung/pull/28))

## 2. Dezember 2026

- Bankprüfung für Moldau und Montenegro: Die Bank wird angezeigt; eine unbekannte Bankleitzahl bleibt gültig, mit Hinweis, weil die Verzeichnisse nur Banken führen. ([#27](https://github.com/alexanderwendel8/iban-pruefung/pull/27))

## 30. November 2026

- Länderliste unter „Erklärungen“ und Quellenliste in der Fußzeile werden nachgeladen, wenn der erste Abruf beim BIC-Verzeichnis fehlschlägt. ([#26](https://github.com/alexanderwendel8/iban-pruefung/pull/26))
- Bankprüfung für vier weitere Länder des BIC-Verzeichnisses: Luxemburg und Norwegen mit vollständigem Verzeichnis (eine unbekannte Bankleitzahl macht die IBAN ungültig), Andorra und Vatikanstadt mit Hinweis bei unbekannter Bankleitzahl. ([#25](https://github.com/alexanderwendel8/iban-pruefung/pull/25))
- Der Link zum Änderungsprotokoll in der Fußzeile heißt jetzt „Changelog“. ([#24](https://github.com/alexanderwendel8/iban-pruefung/pull/24))
- Änderungsprotokoll auf Deutsch und Englisch angelegt und in der Fußzeile verlinkt. ([#23](https://github.com/alexanderwendel8/iban-pruefung/pull/23))
- Bankangaben: Die Adresse steht zweizeilig direkt unter dem Banknamen, der BIC folgt danach. ([#22](https://github.com/alexanderwendel8/iban-pruefung/pull/22))
- Vorschaubild und Angaben für die Vorschau beim Teilen des Links. ([#21](https://github.com/alexanderwendel8/iban-pruefung/pull/21))
- Kopfband mit Überschrift und Unterzeile wie im BIC-Verzeichnis; Favicons der Seiten im Menü. ([#20](https://github.com/alexanderwendel8/iban-pruefung/pull/20))
- README auf Englisch. Beide Fassungen werden gemeinsam gepflegt; eine Prüfung bei jedem Pull Request stellt das sicher und führt alle Tests aus. ([#18](https://github.com/alexanderwendel8/iban-pruefung/pull/18), [#19](https://github.com/alexanderwendel8/iban-pruefung/pull/19))
- Favicon angelegt und als Zeichen vor die Überschrift gesetzt. ([#14](https://github.com/alexanderwendel8/iban-pruefung/pull/14), [#17](https://github.com/alexanderwendel8/iban-pruefung/pull/17))
- Flaggen bei den Ländern (flag-icons); der Hinweis dazu steht unter „Alle Quellen“. ([#15](https://github.com/alexanderwendel8/iban-pruefung/pull/15), [#16](https://github.com/alexanderwendel8/iban-pruefung/pull/16))
- Fußzeile mit Quellen und rechtlichen Hinweisen sowie äußere Breite wie im BIC-Verzeichnis. ([#14](https://github.com/alexanderwendel8/iban-pruefung/pull/14))

## 29. November 2026

- Test-IBANs für Monaco und San Marino ergänzt. ([#13](https://github.com/alexanderwendel8/iban-pruefung/pull/13))
- Erklärungen aufklappbar und standardmäßig zu. ([#12](https://github.com/alexanderwendel8/iban-pruefung/pull/12))
- Menü ganz oben mit Links zur IBAN-Prüfung und zum BIC-Verzeichnis, gesteuert über eine eigene Datei. ([#11](https://github.com/alexanderwendel8/iban-pruefung/pull/11))
- Bankprüfung: Eine unbekannte Bankleitzahl macht die IBAN nur noch in Ländern mit vollständigem Verzeichnis ungültig. In Ländern mit lückenhaftem Verzeichnis bleibt sie gültig, mit Hinweis. ([#9](https://github.com/alexanderwendel8/iban-pruefung/pull/9), [#10](https://github.com/alexanderwendel8/iban-pruefung/pull/10))

## 28. November 2026

- Die im Browser verwendeten Test-IBANs liegen als Datei im Repo. ([#8](https://github.com/alexanderwendel8/iban-pruefung/pull/8))
- Bankprüfung für alle Länder des BIC-Verzeichnisses; in Ungarn über den achtstelligen Filialcode. Die Quelle der Bankdaten wird angezeigt. ([#7](https://github.com/alexanderwendel8/iban-pruefung/pull/7))

## 27. November 2026

- Erklärung vom Seitenanfang nach unten verschoben. ([#6](https://github.com/alexanderwendel8/iban-pruefung/pull/6))
- Vierter Prüfschritt „Bank“: Die Bankleitzahl wird im BIC-Verzeichnis nachgeschlagen; Name, BIC und Ort der Bank werden angezeigt. ([#5](https://github.com/alexanderwendel8/iban-pruefung/pull/5))
- Bei gültiger IBAN werden Land, SEPA-Teilnahme, Bankleitzahl, Filiale und Kontonummer angezeigt. ([#4](https://github.com/alexanderwendel8/iban-pruefung/pull/4))

## 26. November 2026

- Checkbox „Details anzeigen“; ohne Haken erscheint nur das Prüfergebnis. ([#3](https://github.com/alexanderwendel8/iban-pruefung/pull/3))
- Dritter Prüfschritt „Struktur“: Ziffern und Buchstaben an den vom Land vorgesehenen Stellen. ([#2](https://github.com/alexanderwendel8/iban-pruefung/pull/2))
- Erste Fassung: IBAN-Spezifikation, Länderformate aus der SWIFT IBAN Registry, Testvektoren und Weboberfläche mit den Prüfschritten „Länge“ und „Prüfziffer“. ([#1](https://github.com/alexanderwendel8/iban-pruefung/pull/1))
