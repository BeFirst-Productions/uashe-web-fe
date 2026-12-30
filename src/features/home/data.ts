import { Factory, Layers, ShieldCheck, UserRound } from "lucide-react";

export const range = [
  {
    id: "3t-forklift",
    name: "3 Ton Forklift",
    capacity: "3T · CPCD30-A2W55",
    description: "Mitsubishi S4S diesel, 4.7 m triplex full free mast.",
    image: "/images/products/a2.jpeg",
    href: "/products/3t-forklift",
  },
  {
    id: "5t-forklift",
    name: "5 Ton Forklift",
    capacity: "5T · CPCD50-A2XW76",
    description: "Mitsubishi S6S diesel, 4.5 m triplex full free mast.",
    image: "/images/products/x-series.jpeg",
    href: "/products/5t-forklift",
  },
  {
    id: "7t-rough-terrain",
    name: "7 Ton 4×4 Rough Terrain",
    capacity: "7T · CPCD70-XW70C-RT4",
    description: "Cummins QSF3.8 diesel, 4×4 rough-terrain drivetrain, 4.5 m duplex mast.",
    image: "/images/products/x-series-heavy.jpeg",
    href: "/products/7t-rough-terrain",
  },
  {
    id: "10t-forklift",
    name: "10 Ton Forklift",
    capacity: "10T · CPCD100-A2W14B",
    description: "ISUZU A-6BG1QP diesel, 4.5 m duplex mast for yards and logistics.",
    image: "/images/products/terrain.jpeg",
    href: "/products/10t-forklift",
  },
  {
    id: "16t-forklift",
    name: "16 Ton Forklift",
    capacity: "16T · CPCD160-XRXW25B",
    description: "Cummins QSB 6.7-C160 diesel, 4.5 m duplex mast for ports and bulk cargo.",
    image: "/images/products/x-heavy.webp",
    href: "/products/16t-forklift",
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
    href: "/products/7t-rough-terrain",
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
