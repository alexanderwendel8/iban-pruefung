// Menü ganz oben auf der Seite. Inhalt und Aussehen stehen hier, sonst nirgends:
// EINTRAEGE bestimmt die Links samt Zeichen, AUSSEHEN Farben, Schrift und Maße.
//
// Einbinden (auch von einer anderen Seite aus, die Datei bringt alles mit):
//   <script src="web/menue.js" data-aktiv="iban-pruefung" defer></script>
// `data-aktiv` nennt die `id` des Eintrags, der als aktuelle Seite markiert wird.

(() => {
  // `zeichen` ist das Favicon der jeweiligen Seite als SVG. Es steht hier ausgeschrieben,
  // damit das Menü auf jeder Seite ohne weitere Dateien auskommt; ändert sich ein Favicon
  // (hier web/favicon.svg, im BIC-Verzeichnis in web/index.html), hier nachziehen.
  const EINTRAEGE = [
    {
      id: "iban-pruefung",
      titel: "IBAN-Prüfung",
      url: "https://alexanderwendel8.github.io/iban-pruefung/",
      zeichen:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#1f5fbf"/>' +
        '<path d="M8.5 16.5l5 5 10-11" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    },
    {
      id: "bic-verzeichnis",
      titel: "BIC-Verzeichnis",
      url: "https://alexanderwendel8.github.io/bic-verzeichnis/",
      zeichen:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#c8102e"/>' +
        '<path d="M6 13h20v-2L16 5 6 11zM8 15h3v8H8zm6.5 0h3v8h-3zM21 15h3v8h-3zM6 25h20v2H6z" fill="#fff"/></svg>',
    },
  ];

  const AUSSEHEN = {
    breite: "1100px", // größte Breite des Inhalts, wie auf beiden Seiten
    hoehe: "3rem",
    schrift: '600 .95rem/1 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    abstand: "1.5rem", // zwischen den Einträgen
    zeichen: "18px", // Kantenlänge der Favicons
    zeichenAbstand: "8px", // zwischen Favicon und Titel
    hell: { hintergrund: "#ffffff", text: "#5b6875", aktiv: "#16202b", markierung: "#1f5fbf", rand: "#d5dbe2" },
    dunkel: { hintergrund: "#1b2129", text: "#9aa7b4", aktiv: "#e8edf2", markierung: "#8ab4f8", rand: "#323b46" },
  };

  const farben = (f) =>
    `--menue-bg:${f.hintergrund};--menue-text:${f.text};--menue-aktiv:${f.aktiv};` +
    `--menue-marke:${f.markierung};--menue-rand:${f.rand};`;

  const stil = document.createElement("style");
  stil.textContent = `
    .menue { ${farben(AUSSEHEN.hell)} background: var(--menue-bg); border-bottom: 1px solid var(--menue-rand); }
    @media (prefers-color-scheme: dark) { .menue { ${farben(AUSSEHEN.dunkel)} } }
    .menue ul {
      list-style: none; margin: 0 auto; padding: 0 16px; max-width: ${AUSSEHEN.breite};
      display: flex; flex-wrap: wrap; gap: 0 ${AUSSEHEN.abstand};
    }
    .menue a {
      display: flex; align-items: center; gap: ${AUSSEHEN.zeichenAbstand}; height: ${AUSSEHEN.hoehe}; box-sizing: border-box;
      font: ${AUSSEHEN.schrift}; color: var(--menue-text); text-decoration: none;
      border-bottom: 2px solid transparent; margin-bottom: -1px;
    }
    .menue a img { flex: none; width: ${AUSSEHEN.zeichen}; height: ${AUSSEHEN.zeichen}; }
    .menue a:hover { color: var(--menue-aktiv); }
    .menue a:focus-visible { outline: 2px solid var(--menue-marke); outline-offset: -2px; }
    .menue a[aria-current="page"] { color: var(--menue-aktiv); border-bottom-color: var(--menue-marke); }
  `;

  const aktiv = document.currentScript?.dataset.aktiv;
  const nav = document.createElement("nav");
  nav.className = "menue";
  nav.setAttribute("aria-label", "Hauptmenü");
  const liste = document.createElement("ul");
  for (const eintrag of EINTRAEGE) {
    const link = document.createElement("a");
    link.href = eintrag.url;
    if (eintrag.zeichen) {
      const bild = document.createElement("img");
      bild.src = `data:image/svg+xml,${encodeURIComponent(eintrag.zeichen)}`;
      bild.alt = ""; // Schmuck, der Titel steht daneben
      link.append(bild);
    }
    link.append(eintrag.titel);
    // ohne data-aktiv entscheidet die Adresse der Seite
    if (aktiv ? eintrag.id === aktiv : location.href.startsWith(eintrag.url)) {
      link.setAttribute("aria-current", "page");
    }
    const li = document.createElement("li");
    li.append(link);
    liste.append(li);
  }
  nav.append(liste);

  const einsetzen = () => {
    document.head.append(stil);
    document.body.prepend(nav);
  };
  if (document.body) einsetzen();
  else document.addEventListener("DOMContentLoaded", einsetzen);
})();
