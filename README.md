# iban-pruefung

Deutsch · [English](README.en.md)

Prüft IBANs nach ISO 13616 Schritt für Schritt, als statische Seite für GitHub Pages: <https://iban-pruefung.wendel.co.at/>

- [Weboberfläche](index.html) – Schritte bisher: Länge, Prüfziffer, Struktur, Bank (für die Länder des [BIC-Verzeichnisses](https://github.com/alexanderwendel8/bic-verzeichnis))
- [IBAN-Spezifikation](docs/iban-spezifikation.md)
- [Länderformate (JSON)](spec/iban-registry.json), erzeugt aus der [SWIFT IBAN Registry](spec/sources/iban-registry.txt)
- [Testvektoren (JSON)](spec/test-vectors.json) für die Formatprüfung
- [Test-IBANs (JSON)](spec/test-ibans.json) zum Durchspielen der Seite, auch mit Bankprüfung
- [Änderungsprotokoll](CHANGELOG.md) nach Datum

Lokal starten: `python3 -m http.server`, dann <http://localhost:8000>.
Tests: `node --test web/*.test.mjs` und `python3 scripts/build_registry.py`.

GitHub Pages: unter Settings → Pages „Deploy from a branch“ wählen, Ordner `/ (root)`. Die eigene Domain steht in der Datei `CNAME`.

Diese README gibt es auf Deutsch (`README.md`) und Englisch (`README.en.md`). Beide werden immer gemeinsam geändert; bei Abweichungen gilt die deutsche Fassung. Dasselbe gilt für das Änderungsprotokoll (`CHANGELOG.md`, `CHANGELOG.en.md`). Die Prüfung `.github/workflows/pruefen.yml` schlägt im Pull Request fehl, wenn nur eine der beiden Fassungen geändert wurde oder ihr Aufbau abweicht.
