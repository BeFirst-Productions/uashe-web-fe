import { Factory, Layers, ShieldCheck, UserRound } from "lucide-react";

export const range = [
  { id: "a2-standard", name: "A2 Series Forklift", capacity: "1.5T – 3.8T", image: "/images/range-1.webp", href: "/products/a2-series" },
  { id: "a2-heavy", name: "A2 Series Heavy Forklift", capacity: "4.0T – 5.5T", image: "/images/range-2.webp", href: "/products/a2-series" },
  { id: "x-series", name: "X Series Forklift", capacity: "5.0T – 10T", image: "/images/range-3.webp", href: "/products/x-series" },
  { id: "x-heavy", name: "X Series Large Capacity", capacity: "12T – 16T", image: "/images/products/hero.webp", href: "/products/x-series-heavy" },
  { id: "rough-terrain", name: "Rough Terrain Forklift", capacity: "5.0T – 10T", image: "/images/solutions/hero.webp", href: "/products/rough-terrain" },
];

export const reasons = [
  {
    title: "Reliable Equipment",
    icon: ShieldCheck,
    description: "Robust masts, durable frames, and dependable braking systems designed to support demanding material handling operations.",
  },
  {
    title: "Multiple Capacities",
    icon: Layers,
    description: "A diverse product range with lifting capacities from 4 to 16 tonnes, offering solutions for different industrial requirements.",
  },
  {
    title: "Industrial Applications",
    icon: Factory,
    description: "Equipment suitable for warehouses, manufacturing facilities, construction sites, ports, logistics yards, and other industrial environments.",
  },
  {
    title: "Operator Comfort",
    icon: UserRound,
    description: "Ergonomic controls, practical cabin designs, and clear visibility to support operator convenience and productivity.",
  },
];

export const filters = [
  { name: "load", label: "Load Weight", options: ["1.5T", "2.5T", "3.8T"] },
  { name: "environment", label: "Working Environment", options: ["Indoor", "Outdoor", "Rough Terrain"] },
  { name: "height", label: "Lift Height", options: ["3m", "4.5m", "6m"] },
];

export const solutions = [
  { title: "Beyond The Pavement", image: "/images/pavement.webp", wide: false },
  { title: "Industry Solutions", image: "/images/industry.webp", wide: true },
  { title: "Industry Solutions", image: "/images/parts.webp", wide: true },
];
