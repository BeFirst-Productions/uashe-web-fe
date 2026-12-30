export type IndustryItem = {
  slug: string;
  title: string;
  text: string;
  details: readonly string[];
  recommended: string;
  capacity: string;
  image: string;
};

export const industries: IndustryItem[] = [
  {
    slug: "retail",
    title: "Retail & Wholesale",
    text: "Efficient Handling for Everyday Business Operations.",
    details: [
      "Retail and wholesale businesses require dependable equipment to manage incoming deliveries, bulk materials, and warehouse inventory.",
      "UASHE-LIFT forklifts support loading, unloading, pallet movement, and organised warehouse operations.",
    ],
    recommended: "Recommended Range: A2 Series – 4 to 5.5 Tonnes.",
    capacity: "4 - 5.5T",
    image: "/images/solutions/retail.webp",
  },
  {
    slug: "food",
    title: "Food & Pharmaceuticals",
    text: "Organised Material Handling for Controlled Environments.",
    details: [
      "Food and pharmaceutical distribution facilities require efficient material movement and organised storage operations.",
      "Our forklift solutions support warehouse activities, pallet handling, loading, and inventory movement.",
    ],
    recommended: "Recommended Range: A2 Series – 4 to 5.5 Tonnes.",
    capacity: "4 - 5.5T",
    image: "/images/solutions/food.webp",
  },
  {
    slug: "logistics",
    title: "Transport & Logistics",
    text: "Keep Your Supply Chain Moving.",
    details: [
      "Logistics and transportation facilities depend on efficient loading, unloading, and movement of goods.",
      "UASHE-LIFT offers forklift solutions for distribution centres, logistics hubs, transportation yards, and warehouse operations.",
    ],
    recommended: "Recommended Range: A2 Series and X Series.",
    capacity: "4 - 10T",
    image: "/images/solutions/logistics.webp",
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    text: "Powering Industrial Production.",
    details: [
      "Manufacturing operations involve continuous movement of raw materials, machinery components, industrial equipment, and finished products.",
      "Our X Series forklifts provide higher lifting capacities for demanding factory and production environments.",
    ],
    recommended: "Recommended Range: X Series – 5 to 10 Tonnes.",
    capacity: "5 - 10T",
    image: "/images/solutions/manufacturing.webp",
  },
  {
    slug: "automotive",
    title: "Automotive",
    text: "Supporting Automotive Material Handling.",
    details: [
      "Automotive facilities require reliable equipment to move vehicle components, assemblies, spare parts, and industrial materials.",
      "Our forklift range supports factory operations, warehouse storage, and material movement.",
    ],
    recommended: "Recommended Range: A2 Series and X Series.",
    capacity: "4 - 10T",
    image: "/images/solutions/automotive.webp",
  },
  {
    slug: "ports",
    title: "Ports & Terminals",
    text: "Heavy-Duty Lifting for Demanding Operations.",
    details: [
      "Ports and terminals require powerful equipment capable of handling heavy materials and cargo in demanding operating environments.",
      "UASHE-LIFT's high-capacity forklifts are designed to support industrial lifting and heavy material handling requirements.",
    ],
    recommended: "Recommended Range: X Series Heavy – 12 to 16 Tonnes.",
    capacity: "12 - 16T",
    image: "/images/solutions/ports.webp",
  },
  {
    slug: "chemical",
    title: "Chemical & Energy",
    text: "Material Handling for Industrial Environments.",
    details: [
      "Chemical and energy facilities handle different types of industrial materials, containers, and heavy equipment.",
      "Our forklift solutions can support suitable material handling applications with appropriate attachments and equipment configurations.",
      "Specific site safety requirements and equipment suitability should be confirmed before selection.",
    ],
    recommended: "Recommended Range: X Series, subject to application requirements.",
    capacity: "5 - 10T",
    image: "/images/solutions/chemical.webp",
  },
  {
    slug: "forestry",
    title: "Forestry & Wood",
    text: "Built for Challenging Outdoor Conditions.",
    details: [
      "Timber yards and forestry operations often involve uneven ground, outdoor material storage, and demanding handling conditions.",
      "Our rough terrain forklift range offers specialised configurations for outdoor material handling.",
    ],
    recommended: "Recommended Range: Rough Terrain – 5 to 10 Tonnes.",
    capacity: "5 - 10T",
    image: "/images/solutions/forestry.webp",
  },
  {
    slug: "construction",
    title: "Construction & Stone Yards",
    text: "Strength for Demanding Ground Conditions.",
    details: [
      "Construction sites and stone yards require equipment capable of handling heavy materials across challenging surfaces.",
      "UASHE-LIFT rough terrain forklifts offer 2WD and 4WD options to support different outdoor operating requirements.",
    ],
    recommended: "Recommended Range: Rough Terrain – 5 to 10 Tonnes.",
    capacity: "5 - 10T",
    image: "/images/solutions/construction.webp",
  },
];

export const criteria = [
  "Load weight and dimensions.",
  "Required lifting height.",
  "Indoor or outdoor operating conditions.",
  "Ground surface and terrain.",
  "Daily operating requirements.",
  "Required attachments and accessories.",
];
