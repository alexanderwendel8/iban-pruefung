// Menü ganz oben auf der Seite. Inhalt und Aussehen stehen hier, sonst nirgends:
// EINTRAEGE bestimmt die Links, AUSSEHEN Farben, Schrift und Maße.
//
// Einbinden (auch von einer anderen Seite aus, die Datei bringt alles mit):
//   <script src="web/menue.js" data-aktiv="iban-pruefung" defer></script>
// `data-aktiv` nennt die `id` des Eintrags, der als aktuelle Seite markiert wird.

(() => {
  const EINTRAEGE = [
    { id: "iban-pruefung", titel: "IBAN-Prüfung", url: "https://alexanderwendel8.github.io/iban-pruefung/" },
    { id: "bic-verzeichnis", titel: "BIC-Verzeichnis", url: "https://alexanderwendel8.github.io/bic-verzeichnis/" },
  ];

  const AUSSEHEN = {
    breite: "40rem", // größte Breite des Inhalts, wie der Seiteninhalt darunter
    hoehe: "3rem",
    schrift: '600 .95rem/1 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    abstand: "1.5rem", // zwischen den Einträgen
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
      list-style: none; margin: 0 auto; padding: 0 1rem; max-width: ${AUSSEHEN.breite};
      display: flex; flex-wrap: wrap; gap: 0 ${AUSSEHEN.abstand};
    }
    .menue a {
      display: flex; align-items: center; height: ${AUSSEHEN.hoehe}; box-sizing: border-box;
      font: ${AUSSEHEN.schrift}; color: var(--menue-text); text-decoration: none;
      border-bottom: 2px solid transparent; margin-bottom: -1px;
    }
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
    link.textContent = eintrag.titel;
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
