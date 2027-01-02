const img = (name: string) => `/images/products/${name}.webp`;

export type ProductSpec = { label: string; value: string };
export type ProductHighlight = { label: string; value: string };
export type ProductGalleryImage = { src: string; label: string };

export const products = [
  {
    slug: "3t-forklift",
    name: "3 Ton Forklift",
    shortLabel: "3 Ton",
    models: "CPCD30-A2W55",
    year: "2026",
    load: "3 Ton",
    height: "4.7 m triplex full free",
    fuel: "Mitsubishi S4S diesel",
    summary:
      "Agile 3.0-tonne counterbalance diesel forklift featuring a Mitsubishi S4S engine, solid tyres, and a 4.7 m triplex full-free mast for efficient indoor and loading-bay handling.",
    image: img("a2"),
    highlights: [
      { label: "Rated Load", value: "3.0 Ton" },
      { label: "Mast Lift", value: "4.7 m Triplex" },
      { label: "Powertrain", value: "Mitsubishi S4S" },
      { label: "Fork Size", value: "1220 mm IIIA" },
    ] satisfies ProductHighlight[],
    specs: [
      { label: "Model", value: "CPCD30-A2W55" },
      { label: "Make", value: "UASHE-Lift - China" },
      { label: "Model Year", value: "2026" },
      { label: "Engine", value: "Mitsubishi S4S diesel engine" },
      { label: "Mast Type", value: "4.7 m Triplex full free mast" },
      { label: "Transmission", value: "Chinese transmission" },
      { label: "Fork", value: "122 × 45 × 1220 mm IIIA fork" },
      { label: "Tires", value: "Zhengxin solid tyre" },
      { label: "Suspension", value: "SC29-15 suspension seat with switch, armrest & sequential seat belt" },
      { label: "Color", value: "Blue RAL-5002 / Black" },
    ] satisfies ProductSpec[],
    included: [
      "LED working lights",
      "Dual rear-view mirror",
      "Tools set",
      "Cascade side shifter",
      "Emergency push button, horn",
      "Engine cover hood key",
    ],
  },
  {
    slug: "5t-forklift",
    name: "5 Ton Forklift",
    shortLabel: "5 Ton",
    models: "CPCD50-A2XW76",
    year: "2026",
    load: "5 Ton",
    height: "4.5 m triplex full free",
    fuel: "Mitsubishi S6S diesel",
    summary:
      "Dependable 5.0-tonne diesel forklift built around a Mitsubishi S6S engine, super-elastic tyres, and a 4.5 m triplex full-free mast for continuous warehouse and yard shifts.",
    image: "/images/products/100/UASHE-LIFT-100_03_Left_Side.jpg",
    cardImageClass: "object-cover object-[50%_58%]",
    gallery: [
      {
        src: "/images/products/100/UASHE-LIFT-100_02_Front_Clean.jpg",
        label: "Front Quarter",
      },
      {
        src: "/images/products/100/UASHE-LIFT-100_03_Left_Side.jpg",
        label: "Left Profile",
      },
      {
        src: "/images/products/100/UASHE-LIFT-100_01_Front_Title.jpg",
        label: "Front Showcase",
      },
    ] satisfies ProductGalleryImage[],
    highlights: [
      { label: "Rated Load", value: "5.0 Ton" },
      { label: "Mast Lift", value: "4.5 m Triplex" },
      { label: "Powertrain", value: "Mitsubishi S6S" },
      { label: "Fork Size", value: "1520 mm IIIA" },
    ] satisfies ProductHighlight[],
    specs: [
      { label: "Model", value: "CPCD50-A2XW76" },
      { label: "Make", value: "UASHE-Lift - China" },
      { label: "Model Year", value: "2026" },
      { label: "Engine", value: "Mitsubishi S6S diesel engine" },
      { label: "Mast Type", value: "4.5 m Triplex full free mast" },
      { label: "Transmission", value: "Chinese transmission" },
      { label: "Fork", value: "150 × 50 × 1520 mm IIIA fork" },
      { label: "Tires", value: "Super elastic tyre" },
      { label: "Suspension", value: "S421 seat with foldable backrest (Black belt)" },
      { label: "Color", value: "Blue RAL-5002 / Black" },
    ] satisfies ProductSpec[],
    included: [
      "LED working lights",
      "Dual rear-view mirror",
      "Tools set",
      "Cascade side shifter",
      "Emergency push button, horn",
      "Engine cover hood key",
    ],
  },
  {
    slug: "7t-rough-terrain",
    name: "7 Ton 4×4 Rough Terrain",
    shortLabel: "7T 4×4",
    models: "CPCD70-XW70C-RT4",
    year: "2026",
    load: "7 Ton",
    height: "4.5 m duplex",
    fuel: "Cummins QSF3.8 diesel, 86 kW",
    summary:
      "7.0-tonne four-wheel-drive rough-terrain forklift powered by an 86 kW Euro IIIA Cummins QSF3.8 engine delivering 470 N·m peak torque across unpaved and outdoor sites.",
    image: img("rough-terrain"),
    gallery: [
      {
        src: "/images/products/7t-rough-terrain/UASHE-LIFT-70_02_Front_Clean.jpg",
        label: "Front Quarter",
      },
      {
        src: "/images/products/7t-rough-terrain/UASHE-LIFT-70_03_Side.jpg",
        label: "Left Profile",
      },
      {
        src: "/images/products/7t-rough-terrain/UASHE-LIFT-70_06_Right_Side_Clean.jpg",
        label: "Right Profile",
      },
      {
        src: "/images/products/7t-rough-terrain/UASHE-LIFT-70_04_Rear.jpg",
        label: "Rear Quarter",
      },
      {
        src: "/images/products/7t-rough-terrain/UASHE-LIFT-70_01_Front_Title.jpg",
        label: "Front Showcase",
      },
      {
        src: "/images/products/7t-rough-terrain/UASHE-LIFT-70_05_Right_Side_Title.jpg",
        label: "Side Showcase",
      },
    ] satisfies ProductGalleryImage[],
    highlights: [
      { label: "Drivetrain", value: "7.0 Ton 4×4" },
      { label: "Output", value: "86 kW / 470 N·m" },
      { label: "Engine", value: "Cummins QSF3.8" },
      { label: "Fork Size", value: "1820 mm IVA" },
    ] satisfies ProductHighlight[],
    specs: [
      { label: "Model", value: "CPCD70-XW70C-RT4" },
      { label: "Make", value: "UASHE-LIFT - China" },
      { label: "Model Year", value: "2026" },
      { label: "Configuration", value: "7.0T Four-Wheel Drive Rough Terrain Forklift" },
      { label: "Engine", value: "Cummins QSF3.8t3TC115, 86 kW, Euro IIIA, 4 cylinders (Max torque: 470 N·m)" },
      { label: "Mast Type", value: "4.5 m Duplex mast" },
      { label: "Transmission", value: "HC (3 forward / 1 reverse shifts)" },
      { label: "Fork", value: "150 × 65 × 1820 mm IVA" },
      { label: "Tires", value: "Pneumatic front / Pneumatic rear tire" },
      { label: "Valve", value: "4th valve with lever" },
      { label: "Suspension", value: "SC29-15 suspension seat (adjustable armrests and switch)" },
      { label: "Color", value: "HANGCHA Red 4S-888 / Dawn Black 2S-999" },
    ] satisfies ProductSpec[],
    included: [
      "Cab (Non-CE, for Exports)",
      "Air conditioner",
      "Dual rear-view mirror",
      "Hangcha Integral SSFP HC70-TJ-1900-RT (Four Valve)",
      "Toolbox",
    ],
  },
  {
    slug: "10t-forklift",
    name: "10 Ton Forklift",
    shortLabel: "10 Ton",
    models: "CPCD100-A2W14B",
    year: "2026",
    load: "10 Ton",
    height: "4.5 m duplex",
    fuel: "ISUZU A-6BG1QP diesel",
    summary:
      "Heavy-duty 10.0-tonne industrial handler pairing an ISUZU A-6BG1QP diesel engine with an Okamura transmission, front dual solid tyres, and an enclosed AC cabin.",
    image: "/images/products/100/UASHE-LIFT-100_03_Left_Side.jpg",
    cardImageClass: "object-cover object-[50%_58%]",
    gallery: [
      {
        src: "/images/products/100/UASHE-LIFT-100_02_Front_Clean.jpg",
        label: "Front Quarter",
      },
      {
        src: "/images/products/100/UASHE-LIFT-100_03_Left_Side.jpg",
        label: "Left Profile",
      },
      {
        src: "/images/products/100/UASHE-LIFT-100_01_Front_Title.jpg",
        label: "Front Showcase",
      },
    ] satisfies ProductGalleryImage[],
    highlights: [
      { label: "Rated Load", value: "10.0 Ton" },
      { label: "Transmission", value: "Okamura" },
      { label: "Engine", value: "ISUZU A-6BG1QP" },
      { label: "Fork Size", value: "2440 mm" },
    ] satisfies ProductHighlight[],
    specs: [
      { label: "Model", value: "CPCD100-A2W14B" },
      { label: "Make", value: "UASHE-Lift - China" },
      { label: "Model Year", value: "2026" },
      { label: "Engine", value: "ISUZU A-6BG1QP diesel engine" },
      { label: "Mast Type", value: "4.5 m Duplex mast" },
      { label: "Transmission", value: "Okamura transmission" },
      { label: "Fork", value: "2440 mm fork" },
      { label: "Tires", value: "Front dual solid tyres" },
      { label: "Valve", value: "4th valve with lever" },
      { label: "Suspension", value: "SC29-15 suspension seat with switch, armrest & sequential seat belt" },
      { label: "Color", value: "Blue RAL-5002 / Black" },
    ] satisfies ProductSpec[],
    included: [
      "HC cabin",
      "Air conditioner",
      "LED working lights",
      "Dual rear-view mirror",
      "Double air-cleaner",
      "Tools set",
      "Integral side shifter and fork positioner (HC100-TJ-2400)",
      "Emergency push button, horn",
      "Engine cover hood key",
    ],
  },
  {
    slug: "16t-forklift",
    name: "16 Ton Forklift",
    shortLabel: "16 Ton",
    models: "CPCD160-XRXW25B",
    year: "2027",
    load: "16 Ton",
    height: "4.5 m duplex",
    fuel: "Cummins QSB 6.7-C160 diesel",
    summary:
      "Flagship 16.0-tonne heavy forklift driven by a Cummins QSB 6.7-C160 diesel engine and Okamura transmission, complete with climate-controlled HC cabin and fork positioner.",
    image: "/images/products/160/UASHE-LIFT-160_04_Right_Side.jpg",
    cardImageClass: "object-cover object-[50%_57%]",
    gallery: [
      {
        src: "/images/products/160/UASHE-LIFT-160_02_Front_Clean.jpg",
        label: "Front Quarter",
      },
      {
        src: "/images/products/160/UASHE-LIFT-160_04_Right_Side.jpg",
        label: "Right Profile",
      },
      {
        src: "/images/products/160/UASHE-LIFT-160_03_Straight_Front.jpg",
        label: "Mast Front",
      },
      {
        src: "/images/products/160/UASHE-LIFT-160_05_Front_Right.jpg",
        label: "Front Right",
      },
      {
        src: "/images/products/160/UASHE-LIFT-160_01_Front_Title.jpg",
        label: "Front Showcase",
      },
    ] satisfies ProductGalleryImage[],
    highlights: [
      { label: "Rated Load", value: "16.0 Ton" },
      { label: "Transmission", value: "Okamura (China)" },
      { label: "Engine", value: "Cummins QSB 6.7" },
      { label: "Fork Size", value: "2440 mm" },
    ] satisfies ProductHighlight[],
    specs: [
      { label: "Model", value: "CPCD160-XRXW25B" },
      { label: "Make", value: "UASHE-Lift - China" },
      { label: "Model Year", value: "2027" },
      { label: "Engine", value: "Cummins QSB 6.7-C160 diesel engine" },
      { label: "Mast Type", value: "4.5 m Duplex mast" },
      { label: "Transmission", value: "Okamura (China)" },
      { label: "Fork", value: "2440 mm fork" },
      { label: "Tires", value: "Front dual pneumatic tyres" },
      { label: "Valve", value: "4th valve with lever" },
      { label: "Suspension", value: "SC29-15 suspension seat with switch, armrest & sequential seat belt" },
      { label: "Color", value: "Blue RAL-5015 / Black" },
    ] satisfies ProductSpec[],
    included: [
      "HC cabin",
      "Air conditioner",
      "Heater",
      "LED working lights",
      "Tools set",
      "Side-shifting fork positioner (HCX160-FC)",
    ],
  },
];

export type Product = (typeof products)[number] & {
  cardImageClass?: string;
  gallery?: readonly ProductGalleryImage[];
};
export const listing = products;
