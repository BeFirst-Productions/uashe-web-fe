const daily = "Efficient handling for everyday business operations.";

const rows = [
  ["retail", "Retail & Wholesale", daily],
  ["food", "Food & Pharmaceuticals", "Safe and hygienic operations."],
  ["logistics", "Transport & Logistics", "Keep your supply chain moving."],
  ["manufacturing", "Manufacturing", "Powering industrial production."],
  ["automotive", "Automotive", "Supporting automotive material handling."],
  ["ports", "Ports & Terminals", daily],
  ["chemical", "Chemical & Energy", daily],
  ["forestry", "Forestry & Wood", daily],
  ["construction", "Construction & Stone Yards", daily],
] as const;

export const industries = rows.map(([slug, title, text]) => ({
  slug, title, text, capacity: "4 - 7T", image: `/images/solutions/${slug}.webp`,
}));

export const criteria = [
  "Load weight and dimensions.",
  "Required lifting height.",
  "Indoor or outdoor operating conditions.",
  "Ground surface and terrain.",
  "Daily operating requirements.",
  "Required attachments and accessories.",
];
