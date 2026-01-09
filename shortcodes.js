export function normalizeShortcodes(html) {
  return html.replace(
    /\[caption.*?\](.*?)\[\/caption\]/gis,
    (_, inner) => `<figure>${inner}</figure>`
  );
}
