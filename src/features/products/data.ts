const img = (name: string) => `/images/products/${name}.webp`;

export type ProductSpec = { label: string; value: string };

const a2 = {
  slug: "a2-series",
  name: "A2 Series",
  models: "4-5.5 Ton",
  load: "4-5.5 Ton",
  height: "3,000 mm",
  fuel: "Diesel",
  image: img("a2"),
  specs: [
    { label: "Series", value: "A2 Series" },
    { label: "Model year", value: "2027" },
    { label: "Capacity", value: "4-5.5 Ton" },
    { label: "Engine", value: "Diesel" },
    { label: "Lift height", value: "3,000 mm" },
    { label: "Transmission", value: "Powershift hydraulic" },
    { label: "Fork", value: "1220 mm" },
    { label: "Tyres", value: "Pneumatic" },
    { label: "Valve", value: "3rd valve with lever" },
    { label: "Seat", value: "Suspension seat with armrest and seat belt" },
    { label: "Colour", value: "Blue RAL-5015 / Black" },
  ] satisfies ProductSpec[],
  included: [
    "Overhead guard",
    "LED working lights",
    "Tools set",
    "Side-shifter",
    "Reverse alarm & beacon",
  ],
};

const x = {
  slug: "x-series",
  name: "X Series",
  models: "5-10 Ton",
  load: "5-10 Ton",
  height: "3,000 mm",
  fuel: "Diesel / LPG",
  image: img("x"),
  specs: [
    { label: "Series", value: "X Series" },
    { label: "Model year", value: "2027" },
    { label: "Capacity", value: "5-10 Ton" },
    { label: "Fuel", value: "Diesel / LPG" },
    { label: "Lift height", value: "3,000 mm" },
    { label: "Transmission", value: "Powershift hydraulic" },
    { label: "Fork", value: "1220 – 1820 mm" },
    { label: "Tyres", value: "Pneumatic" },
    { label: "Valve", value: "3rd / 4th valve with lever" },
    { label: "Seat", value: "Suspension seat with armrest and seat belt" },
    { label: "Colour", value: "Blue RAL-5015 / Black" },
  ] satisfies ProductSpec[],
  included: [
    "Overhead guard",
    "LED working lights",
    "Tools set",
    "Side-shifter",
    "Reverse alarm & beacon",
  ],
};

const heavy = {
  slug: "x-series-heavy",
  name: "X SERIES HEAVY",
  models: "12-16 Ton",
  load: "12-16 Ton",
  height: "3,000 mm",
  fuel: "Diesel",
  image: img("x-heavy"),
  specs: [
    { label: "Series", value: "X SERIES HEAVY" },
    { label: "Model year", value: "2027" },
    { label: "Capacity", value: "12-16 Ton" },
    { label: "Engine", value: "Cummins QSB 6.7-C160 diesel" },
    { label: "Lift height", value: "3,000 mm" },
    { label: "Transmission", value: "Okamura (China)" },
    { label: "Fork", value: "2440 mm" },
    { label: "Tyres", value: "Front dual pneumatic" },
    { label: "Valve", value: "4th valve with lever" },
    { label: "Seat", value: "SC29-15 suspension seat with switch and armrest, sequential seat belt" },
    { label: "Colour", value: "Blue RAL-5015 / Black" },
  ] satisfies ProductSpec[],
  included: [
    "Cabin",
    "Air conditioner",
    "Heater",
    "LED working lights",
    "Tools set",
    "Side-shifting fork positioner",
  ],
};

const rough = {
  slug: "rough-terrain",
  name: "ROUGH TERRAIN",
  models: "5-10 Ton",
  load: "5-10 Ton",
  height: "3,000 mm",
  fuel: "Diesel",
  image: img("rough-terrain"),
  specs: [
    { label: "Series", value: "ROUGH TERRAIN" },
    { label: "Model year", value: "2027" },
    { label: "Capacity", value: "5-10 Ton" },
    { label: "Engine", value: "Diesel" },
    { label: "Lift height", value: "3,000 mm" },
    { label: "Transmission", value: "2WD / 4WD heavy-duty powershift" },
    { label: "Fork", value: "1520 mm" },
    { label: "Tyres", value: "Deep-lug rough terrain pneumatic" },
    { label: "Valve", value: "4th valve with lever" },
    { label: "Seat", value: "Suspension seat with armrest and seat belt" },
    { label: "Colour", value: "Blue RAL-5015 / Black" },
  ] satisfies ProductSpec[],
  included: [
    "2WD / 4WD off-road options",
    "Overhead guard",
    "LED working lights",
    "Tools set",
    "Side-shifting fork positioner",
  ],
};

export const products = [a2, x, heavy, rough];
export type Product = (typeof products)[number];

/** Matches the 5-card grid in the design by repeating X Series in slot 5. */
export const listing = [...products, x];
