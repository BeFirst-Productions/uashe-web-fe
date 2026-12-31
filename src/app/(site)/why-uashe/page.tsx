import { AboutUasgSection } from "@/features/why-uashe/AboutUasgSection";
import { CommitmentSection } from "@/features/why-uashe/CommitmentSection";
import { DealershipsSection } from "@/features/why-uashe/DealershipsSection";
import { WhoWeServeSection } from "@/features/why-uashe/WhoWeServeSection";
import { WhyChooseSection } from "@/features/why-uashe/WhyChooseSection";
import { WhyCta } from "@/features/why-uashe/WhyCta";
import { WhyHero } from "@/features/why-uashe/WhyHero";

export const metadata = {
  title: "Why UASHE-LIFT",
  description:
    "Backed by United Al Saqer Heavy Equipment L.L.C. and United Al Saqer Group (Est. 1981). Discover our dealerships, commitment, and lifting solutions across the UAE.",
};

export default function WhyUashePage() {
  return (
    <>
      <WhyHero />
      <AboutUasgSection />
      <WhoWeServeSection />
      <DealershipsSection />
      <CommitmentSection />
      <WhyChooseSection />
      <WhyCta />
    </>
  );
}
