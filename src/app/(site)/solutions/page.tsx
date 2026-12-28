import { ChooseEquipment } from "@/features/solutions/ChooseEquipment";
import { IndustryCta } from "@/features/solutions/IndustryCta";
import { IndustryGrid } from "@/features/solutions/IndustryGrid";
import { SolutionsHero } from "@/features/solutions/SolutionsHero";

export const metadata = { title: "Solutions" };

export default function SolutionsPage() {
  return (<><SolutionsHero /><IndustryGrid /><ChooseEquipment /><IndustryCta /></>);
}
