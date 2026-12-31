import Image from "next/image";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { heritageHighlights } from "./data";

export function AboutUasgSection() {
  return (
    <Section id="about-uasg" className="scroll-mt-20 overflow-x-clip">
      <Image
        src="/images/watermark.webp"
        alt=""
        width={380}
        height={267}
        aria-hidden
        className="pointer-events-none absolute -bottom-6 right-10 hidden opacity-70 mix-blend-multiply lg:block"
      />
      <SectionLabel index="01">About United Al Saqer</SectionLabel>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
        <Reveal preset="clip" className="relative pt-8">
          <div className="absolute left-0 top-0 z-10 rounded-xl bg-blue px-5 py-3 text-center text-white shadow-lg shadow-blue/25">
            <span className="block text-[11px] font-medium uppercase tracking-widest text-white/85">
              Established
            </span>
            <strong className="font-display text-4xl font-bold leading-none tabular-nums">
              1981
            </strong>
          </div>
          <div className="ml-5 overflow-hidden rounded-3xl shadow-md shadow-navy/10">
            <Image
              src="/images/solutions/choose.webp"
              alt="UASHE-LIFT forklift operating with the UAE skyline in the background"
              width={1200}
              height={840}
              sizes="(max-width:1024px) 100vw, 580px"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal preset="right" delay={0.1} className="relative space-y-5">
          <span className="block h-1 w-16 bg-red" aria-hidden />
          <AnimatedHeading
            as="h2"
            className="font-display text-3xl font-semibold leading-tight text-navy lg:text-5xl"
            lines={[
              { text: "Experience. Trust." },
              { text: "Industry Leadership.", className: "text-blue" },
            ]}
          />
          <p className="text-base leading-relaxed text-ink/90">
            United Al Saqer Heavy Equipment L.L.C. is a member of United Al Saqer Group LLC (UASG), one of the top
            automotive dealers in the UAE. Established in 1981, United Al Saqer Group has achieved remarkable sales
            growth and developed a strong presence in the UAE automotive and heavy equipment sectors.
          </p>
          <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
            With an established industry background and diversified business operations, the company continues to serve
            individual and corporate customers through a broad range of equipment and services.
          </p>

          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            {heritageHighlights.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-mist p-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy text-white">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue">{label}</p>
                  <p className="mt-0.5 text-sm font-medium text-navy">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
