const img = (name: string) => `/images/products/${name}.webp`;

const a2 = { slug: "a2-series", name: "A2 Series", models: "4, 4.5, 5, 5.5 Tonnes", load: "4 - 5.5 Ton", height: "3,000 mm", fuel: "Diesel", image: img("a2") };
const x = { slug: "x-series", name: "X Series", models: "5, 6, 7, 8.5, 10 Tonnes", load: "5 - 10 Ton", height: "3,000 mm", fuel: "Diesel / LPG", image: img("x") };
const heavy = { slug: "x-series-heavy", name: "X SERIES HEAVY", models: "12, 14, 16 Tonnes", load: "12 - 16 Ton", height: "3,000 mm", fuel: "Diesel", image: img("x-heavy") };
const rough = { slug: "rough-terrain", name: "ROUGH TERRAIN", models: "5, 7, 10 Tonnes", load: "5 - 10 Ton", height: "3,000 mm", fuel: "Diesel", image: img("rough-terrain") };

export const products = [a2, x, heavy, rough];

/** The design repeats X Series as a fifth card. Use `products` here if that was a mistake. */
export const listing = [...products, x];
