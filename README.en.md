# iban-pruefung

[Deutsch](README.md) · English

Checks IBANs against ISO 13616 step by step, as a static site for GitHub Pages: <https://iban-pruefung.wendel.co.at/>

- [Web interface](index.html) – steps so far: length, check digits, structure, bank (for the countries covered by the [BIC directory](https://github.com/alexanderwendel8/bic-verzeichnis))
- [IBAN specification](docs/iban-spezifikation.md) (in German)
- [Country formats (JSON)](spec/iban-registry.json), generated from the [SWIFT IBAN Registry](spec/sources/iban-registry.txt)
- [Test vectors (JSON)](spec/test-vectors.json) for the format check
- [Test IBANs (JSON)](spec/test-ibans.json) for walking through the site, including the bank check
- [Changelog](CHANGELOG.en.md) by date

Run locally: `python3 -m http.server`, then <http://localhost:8000>.
Tests: `node --test web/*.test.mjs` and `python3 scripts/build_registry.py`.

GitHub Pages: under Settings → Pages choose “Deploy from a branch”, folder `/ (root)`. The custom domain is set in the file `CNAME`.

This README exists in German (`README.md`) and English (`README.en.md`). Both are always changed together; if they differ, the German version applies. The same applies to the changelog (`CHANGELOG.md`, `CHANGELOG.en.md`). The check `.github/workflows/pruefen.yml` fails a pull request if only one of the two versions was changed or their structure differs.
