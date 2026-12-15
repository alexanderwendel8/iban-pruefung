[Deutsch](CHANGELOG.md) · English

# Changelog

All changes to the [IBAN check](https://iban-pruefung.wendel.co.at/), by date, newest first. The numbers refer to the pull requests.

This changelog exists in German (`CHANGELOG.md`) and English (`CHANGELOG.en.md`). Both are always changed together; if they differ, the German version applies.

## 15 December 2026

- The menu has a third entry: the BIC check at `bic-pruefung.wendel.co.at`. On phones it tightens up and stays on one line. ([#30](https://github.com/alexanderwendel8/iban-pruefung/pull/30))

## 14 December 2026

- The site now runs on its own domain `iban-pruefung.wendel.co.at`; all addresses have been updated. This restores the bank check, which could not reach the BIC directory since the domains moved. ([#29](https://github.com/alexanderwendel8/iban-pruefung/pull/29))

## 3 December 2026

- Bank check for Ukraine: the bank is shown with its Ukrainian and English name; an unknown bank code invalidates the IBAN. ([#28](https://github.com/alexanderwendel8/iban-pruefung/pull/28))

## 2 December 2026

- Bank check for Moldova and Montenegro: the bank is shown; an unknown bank code stays valid, with a note, because the directories only list banks. ([#27](https://github.com/alexanderwendel8/iban-pruefung/pull/27))

## 30 November 2026

- The country list under “Erklärungen” and the source list in the footer are reloaded if the first request to the BIC directory fails. ([#26](https://github.com/alexanderwendel8/iban-pruefung/pull/26))
- Bank check for four more countries of the BIC directory: Luxembourg and Norway with a complete directory (an unknown bank code invalidates the IBAN), Andorra and Vatican City with a note when the bank code is unknown. ([#25](https://github.com/alexanderwendel8/iban-pruefung/pull/25))
- The footer link to the changelog is now labelled “Changelog”. ([#24](https://github.com/alexanderwendel8/iban-pruefung/pull/24))
- Changelog added in German and English and linked in the footer. ([#23](https://github.com/alexanderwendel8/iban-pruefung/pull/23))
- Bank details: the address is shown on two lines directly below the bank name, followed by the BIC. ([#22](https://github.com/alexanderwendel8/iban-pruefung/pull/22))
- Preview image and metadata for the preview shown when the link is shared. ([#21](https://github.com/alexanderwendel8/iban-pruefung/pull/21))
- Header band with heading and tagline as in the BIC directory; site favicons in the menu. ([#20](https://github.com/alexanderwendel8/iban-pruefung/pull/20))
- README in English. Both versions are maintained together; a check on every pull request enforces this and runs all tests. ([#18](https://github.com/alexanderwendel8/iban-pruefung/pull/18), [#19](https://github.com/alexanderwendel8/iban-pruefung/pull/19))
- Favicon added and shown as a mark before the heading. ([#14](https://github.com/alexanderwendel8/iban-pruefung/pull/14), [#17](https://github.com/alexanderwendel8/iban-pruefung/pull/17))
- Flags next to the countries (flag-icons); the credit is listed under “Alle Quellen”. ([#15](https://github.com/alexanderwendel8/iban-pruefung/pull/15), [#16](https://github.com/alexanderwendel8/iban-pruefung/pull/16))
- Footer with sources and legal notes, and the same outer width as the BIC directory. ([#14](https://github.com/alexanderwendel8/iban-pruefung/pull/14))

## 29 November 2026

- Test IBANs added for Monaco and San Marino. ([#13](https://github.com/alexanderwendel8/iban-pruefung/pull/13))
- Explanations are collapsible and closed by default. ([#12](https://github.com/alexanderwendel8/iban-pruefung/pull/12))
- Menu at the top linking the IBAN check and the BIC directory, controlled by a single file. ([#11](https://github.com/alexanderwendel8/iban-pruefung/pull/11))
- Bank check: an unknown bank code only invalidates the IBAN in countries with a complete directory. In countries with an incomplete directory the IBAN stays valid, with a note. ([#9](https://github.com/alexanderwendel8/iban-pruefung/pull/9), [#10](https://github.com/alexanderwendel8/iban-pruefung/pull/10))

## 28 November 2026

- The test IBANs used in the browser are stored as a file in the repository. ([#8](https://github.com/alexanderwendel8/iban-pruefung/pull/8))
- Bank check for all countries of the BIC directory; in Hungary via the eight-digit branch code. The source of the bank data is shown. ([#7](https://github.com/alexanderwendel8/iban-pruefung/pull/7))

## 27 November 2026

- Explanation moved from the top of the page to the bottom. ([#6](https://github.com/alexanderwendel8/iban-pruefung/pull/6))
- Fourth check step “Bank”: the bank code is looked up in the BIC directory; name, BIC and city of the bank are shown. ([#5](https://github.com/alexanderwendel8/iban-pruefung/pull/5))
- For a valid IBAN, country, SEPA participation, bank code, branch and account number are shown. ([#4](https://github.com/alexanderwendel8/iban-pruefung/pull/4))

## 26 November 2026

- Checkbox “Details anzeigen”; when unticked, only the result is shown. ([#3](https://github.com/alexanderwendel8/iban-pruefung/pull/3))
- Third check step “Struktur”: digits and letters in the positions defined by the country. ([#2](https://github.com/alexanderwendel8/iban-pruefung/pull/2))
- First version: IBAN specification, country formats from the SWIFT IBAN Registry, test vectors and web interface with the check steps “Länge” and “Prüfziffer”. ([#1](https://github.com/alexanderwendel8/iban-pruefung/pull/1))
