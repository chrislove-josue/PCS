// utils.js (par exemple)
export const toSlug = (text) => 
    text
      .toLowerCase()
      .normalize("NFD") // décompose les accents
      .replace(/[\u0300-\u036f]/g, "") // supprime accents
      .replace(/[^a-z0-9]+/g, "-") // remplace tout ce qui n'est pas alphanumérique par tiret
      .replace(/^-+|-+$/g, ""); // supprime tirets au début et fin
  