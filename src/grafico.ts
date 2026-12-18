import { CATALOG } from "./core.ts";

// Deterministic SVG: IBU bars for the whole catalog, sorted by bitterness.
export function graficoSVG(): string {
  const rows = [...CATALOG].sort((a, b) => a.ibu - b.ibu || a.name.localeCompare(b.name));
  const W = 880, rowH = 34, H = 70 + rows.length * rowH;
  const max = 80;
  let body = "";
  rows.forEach((s, i) => {
    const y = 56 + i * rowH;
    const w = Math.round((s.ibu / max) * 520);
    const color = s.ibu >= 55 ? "#f59e0b" : "#34d399";
    body += `<text x="24" y="${y + 16}" fill="#dbe7f3" font-size="15" font-family="sans-serif">${s.name}</text>`;
    body += `<rect x="210" y="${y}" width="${w}" height="20" rx="6" fill="${color}"/>`;
    body += `<text x="${222 + w}" y="${y + 16}" fill="#a9bccd" font-size="14" font-family="sans-serif">${s.ibu} IBU · ${s.abv}% ABV</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">` +
    `<rect width="${W}" height="${H}" fill="#080a10"/>` +
    `<text x="24" y="36" fill="#f2f5f9" font-size="22" font-weight="bold" font-family="sans-serif">ARA 1925 — Beer styles by bitterness (IBU)</text>` +
    body + `</svg>\n`;
}
