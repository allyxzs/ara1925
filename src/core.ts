// ARA 1925 Beer Styles Explorer — core catalog and pairing scorer.
// Pure functions, zero dependencies. Ranges are typical style values.
export interface BeerStyle {
  name: string; family: string; abv: number; ibu: number; srm: number;
  tempC: number; pairings: string[]; note: string;
}
export const CATALOG: BeerStyle[] = [
  { name: "Pilsner", family: "lager", abv: 4.8, ibu: 35, srm: 3, tempC: 4, pairings: ["grilled sausage", "salad", "seafood", "pizza"], note: "crisp, floral hops" },
  { name: "Helles Lager", family: "lager", abv: 5.0, ibu: 18, srm: 4, tempC: 5, pairings: ["roast chicken", "pretzel", "mild cheese"], note: "soft malt, gentle hops" },
  { name: "Hefeweizen", family: "wheat", abv: 5.2, ibu: 12, srm: 4, tempC: 6, pairings: ["brunch", "banana bread", "salad", "seafood"], note: "banana and clove yeast" },
  { name: "Belgian Witbier", family: "wheat", abv: 4.9, ibu: 14, srm: 3, tempC: 5, pairings: ["seafood", "salad", "brunch", "ceviche"], note: "orange peel and coriander" },
  { name: "Pale Ale", family: "ale", abv: 5.4, ibu: 40, srm: 9, tempC: 8, pairings: ["burger", "pizza", "grilled sausage", "cheddar"], note: "balanced caramel and hops" },
  { name: "IPA", family: "ale", abv: 6.5, ibu: 65, srm: 8, tempC: 8, pairings: ["spicy curry", "burger", "blue cheese", "tacos"], note: "assertive hop bitterness" },
  { name: "Saison", family: "ale", abv: 6.0, ibu: 28, srm: 6, tempC: 8, pairings: ["roast chicken", "seafood", "goat cheese", "salad"], note: "dry, peppery, effervescent" },
  { name: "Amber Ale", family: "ale", abv: 5.6, ibu: 28, srm: 14, tempC: 9, pairings: ["burger", "barbecue", "grilled sausage", "cheddar"], note: "toasty caramel malt" },
  { name: "Porter", family: "dark", abv: 5.8, ibu: 30, srm: 28, tempC: 11, pairings: ["barbecue", "chocolate dessert", "stew", "blue cheese"], note: "cocoa and light roast" },
  { name: "Stout", family: "dark", abv: 6.2, ibu: 38, srm: 38, tempC: 12, pairings: ["oysters", "chocolate dessert", "stew", "blue cheese"], note: "coffee roast, creamy" },
  { name: "Sour Ale", family: "sour", abv: 4.5, ibu: 8, srm: 5, tempC: 6, pairings: ["ceviche", "goat cheese", "salad", "seafood"], note: "tart and refreshing" },
  { name: "Barleywine", family: "ale", abv: 10.0, ibu: 70, srm: 16, tempC: 13, pairings: ["blue cheese", "chocolate dessert", "stew"], note: "rich, warming, cellar-worthy" },
];

/** Perceived bitterness: IBU relative to strength (BU:GU style ratio). */
export function bitternessRatio(style: BeerStyle): number {
  return Math.round((style.ibu / (style.abv * 10)) * 100) / 100;
}

export interface ExploreInput { dish?: string; maxIbu?: number; maxAbv?: number; family?: string }

export function explore(input: ExploreInput): any {
  const dish = String(input.dish || "").toLowerCase().trim();
  const maxIbu = input.maxIbu === undefined ? 200 : Number(input.maxIbu);
  const maxAbv = input.maxAbv === undefined ? 20 : Number(input.maxAbv);
  const family = String(input.family || "").toLowerCase().trim();
  if (!(maxIbu >= 0) || !(maxAbv >= 0)) throw new Error("maxIbu and maxAbv must be non-negative numbers");
  const scored = CATALOG
    .filter((s) => s.ibu <= maxIbu && s.abv <= maxAbv && (!family || s.family === family))
    .map((s) => {
      const pairingHit = dish !== "" && s.pairings.some((p) => dish.includes(p) || p.includes(dish));
      let score = 50;
      if (pairingHit) score += 40;
      score -= Math.max(0, s.ibu - 40) * 0.2;      // very bitter needs a reason
      score -= Math.max(0, s.abv - 6) * 2;          // strength is a cost by default
      if (dish.includes("spicy") && s.ibu >= 50) score += 8;  // hops cut chili heat perception for many palates
      if (dish.includes("chocolate") && s.srm >= 25) score += 8;
      return { style: s, pairingHit, score: Math.round(score * 10) / 10 };
    })
    .sort((a, b) => b.score - a.score || a.style.name.localeCompare(b.style.name));
  const top = scored[0];
  const verdict = !top ? "none" : top.pairingHit ? "pairing" : top.style.ibu >= 55 ? "bold" : "gentle";
  return {
    dish: dish || null, maxIbu, maxAbv, family: family || null,
    verdict,
    kpis: [top ? top.style.name : "—", top ? top.style.ibu + " IBU" : "—", scored.length + " / " + CATALOG.length],
    items: scored.slice(0, 6).map((r) => ({
      label: r.style.name,
      value: r.style.ibu + " IBU",
      sub: r.style.family + " · " + r.style.abv + "% ABV · SRM " + r.style.srm + " · serve " + r.style.tempC + "°C · " + r.style.note,
      level: Math.min(100, Math.round(r.style.ibu * 1.3)),
      score: r.score, pairing: r.pairingHit, bitternessRatio: bitternessRatio(r.style),
      pairings: r.style.pairings,
    })),
  };
}

export function analyze(input: any): any { return explore(input || {}); }
export function demoResult(): any { return explore({ dish: "grilled sausage", maxIbu: 45, maxAbv: 6.5 }); }
