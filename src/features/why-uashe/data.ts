import {
  Award,
  Building2,
  Compass,
  Construction,
  Factory,
  Forklift,
  Handshake,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";

export const exclusiveDealers = [
  {
    brand: "TADANO",
    category: "Cranes",
    icon: Construction,
  },
  {
    brand: "New Holland",
    category: "Machinery",
    icon: Factory,
  },
  {
    brand: "ASTRA",
    category: "Trucks",
    icon: Truck,
  },
  {
    brand: "MITSUBISHI",
    category: "Forklift",
    icon: Forklift,
  },
] as const;

export const nonExclusiveDealer = {
  brand: "IVECO",
  category: "Trucks",
  coverage: "Abu Dhabi, Al Ain, and the Western Region.",
  icon: Truck,
} as const;

export const serveMosaic = [
  { src: "/images/solutions/construction.webp", alt: "Construction site operations" },
  { src: "/images/solutions/ports.webp", alt: "Port and container handling operations" },
  { src: "/images/solutions/logistics.webp", alt: "Maritime logistics and terminal operations" },
  { src: "/images/solutions/manufacturing.webp", alt: "Industrial manufacturing facility" },
] as const;

export const commitments = [
  {
    title: "Quality Products",
    description: "Providing established equipment solutions suitable for different industrial applications.",
    icon: ShieldCheck,
  },
  {
    title: "Customer-Focused Service",
    description: "Understanding customer requirements and helping identify suitable equipment.",
    icon: Users,
  },
  {
    title: "Professional Approach",
    description: "Maintaining high standards of professionalism across customer interactions and business operations.",
    icon: Sparkles,
  },
  {
    title: "Long-Term Relationships",
    description: "Building customer confidence through dependable products and professional service.",
    icon: HeartHandshake,
  },
] as const;

export const whyChooseReasons = [
  {
    title: "Industry Experience",
    description: "Backed by United Al Saqer Heavy Equipment and its established presence in the UAE since 1981.",
    icon: Building2,
  },
  {
    title: "Diverse Equipment Portfolio",
    description: "Access to a range of lifting solutions for different industrial requirements.",
    icon: Layers,
  },
  {
    title: "Multiple Lifting Capacities",
    description: "Forklift solutions covering capacities from 4 to 16 tonnes, along with rough terrain options.",
    icon: Forklift,
  },
  {
    title: "Application-Based Recommendations",
    description: "Equipment selection based on load weight, working environment, and lifting requirements.",
    icon: Compass,
  },
  {
    title: "Established Industry Partnerships",
    description: "Supported by the company's dealership relationships with recognised international equipment manufacturers.",
    icon: Handshake,
  },
] as const;

export const heritageHighlights = [
  { label: "Parent Group", value: "United Al Saqer Group LLC (UASG)", icon: Award },
  { label: "Market Presence", value: "UAE Automotive & Heavy Equipment", icon: Building2 },
] as const;
