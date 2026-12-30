import { Factory, Layers, ShieldCheck, UserRound } from "lucide-react";

export const range = [
  {
    id: "a2-series",
    name: "A2 Series Forklift",
    capacity: "4T – 5.5T",
    description: "Agile diesel forklifts designed for dependable everyday warehouse, loading, and pallet handling.",
    image: "/images/products/a2.jpeg",
    href: "/products/a2-series",
  },
  {
    id: "x-series",
    name: "X Series Forklift",
    capacity: "5T – 10T",
    description: "Higher-capacity diesel performance engineered for factories, manufacturing floors, and logistics hubs.",
    image: "/images/products/x-series.jpeg",
    href: "/products/x-series",
  },
  {
    id: "x-series-heavy",
    name: "X Series Heavy Forklift",
    capacity: "12T – 16T",
    description: "High-capacity heavy lifters built for ports, terminals, steel yards, and bulk cargo operations.",
    image: "/images/products/x-series-heavy.jpeg",
    href: "/products/x-series-heavy",
  },
  {
    id: "rough-terrain",
    name: "Rough Terrain",
    capacity: "5T – 10T",
    description: "Specialised outdoor 2WD and 4WD forklifts built for uneven surfaces, construction sites, and timber yards.",
    image: "/images/products/terrain.jpeg",
    href: "/products/rough-terrain",
  },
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
  {
    title: "Beyond The Pavement",
    description: "Explore our rough terrain forklift range, designed for demanding outdoor environments, uneven surfaces, construction sites, timber yards, and other challenging applications.",
    image: "/images/beyond-pavement.webp",
    href: "/products/rough-terrain",
    wide: false,
  },
  {
    title: "Industry Solutions",
    description: "From warehouse operations to heavy industrial applications, discover equipment designed to support your industry's material handling requirements.",
    image: "/images/industry-solutions.webp",
    href: "/solutions",
    wide: true,
  },
  {
    title: "Parts & Service",
    description: "Reliable equipment deserves dependable support. Contact our team for information about parts, maintenance, and service assistance.",
    image: "/images/parts-service.webp",
    href: "/contact",
    wide: true,
  },
];
