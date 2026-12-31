"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { cubicBezier, useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";

const ease = cubicBezier(0.22, 1, 0.36, 1);

const col = "space-y-4 border-white/40 border-dashed md:border-l md:px-4";
const quick = [...site.nav.slice(1), { label: "Privacy Policy", href: "/privacy-policy" }];

const shellVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease },
  },
};

const taglineVariants = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 0.65, delay: 0.1 + i * 0.1, ease },
  }),
};

const columnVariants = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.16 + i * 0.09, ease },
  }),
};

const dividerVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.75, delay: 0.28, ease },
  },
};

const logoVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.93, clipPath: "inset(0 0 100% 0)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.75, delay: 0.32, ease },
  },
};

const bannerWrapVariants = {
  hidden: { opacity: 0, clipPath: "inset(0 0 0 14% round 1rem)" },
  show: {
    opacity: 1,
    clipPath: "inset(0 0 0 0% round 1rem)",
    transition: { duration: 0.85, delay: 0.4, ease },
  },
};

const bannerDriveVariants = {
  hidden: { x: "3%" },
  show: {
    x: "0%",
    transition: { duration: 0.95, delay: 0.42, ease },
  },
};

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const bannerScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.07, 1.03]);

  return (
    <footer ref={footerRef} className="pb-6 pt-12">
      <Container>
        <m.div
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={shellVariants}
          className="overflow-hidden rounded-3xl bg-ink text-sm text-white"
        >
          <div className="grid gap-8 p-6 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:gap-0 md:pb-0">
            <p className="self-center pb-6 font-display text-2xl font-semibold">
              <span className="block overflow-hidden">
                <m.span custom={0} variants={taglineVariants} className="inline-block">
                  Built For Performance.
                </m.span>
              </span>
              <span className="block overflow-hidden text-blue">
                <m.span custom={1} variants={taglineVariants} className="inline-block">
                  Designed For Reliability.
                </m.span>
              </span>
            </p>

            <m.div custom={0} variants={columnVariants} className={col}>
              <h2 className="font-semibold uppercase">Quick links</h2>
              <ul className="space-y-3 pb-6 md:pl-24">
                {quick.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block transition-all hover:translate-x-1 hover:text-blue">
                      » {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </m.div>

            <m.div custom={1} variants={columnVariants} className={col}>
              <h2 className="font-semibold uppercase">Products</h2>
              <ul className="space-y-3 pb-6 lg:pl-10 xl:pl-16">
                {site.products.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className="inline-block transition-all hover:translate-x-1 hover:text-blue">
                      » {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </m.div>

            <m.address custom={2} variants={columnVariants} className={`${col} not-italic`}>
              <h2 className="font-semibold">Info</h2>
              <a className="flex gap-2 transition-colors hover:text-blue" href={`tel:${site.phone.replaceAll(" ", "")}`}>
                <Phone className="size-4" aria-hidden />{site.phone}
              </a>
              <a className="flex gap-2 transition-colors hover:text-blue" href={`mailto:${site.email}`}>
                <Mail className="size-4" aria-hidden />{site.email}
              </a>
              <p className="flex gap-2">
                <MapPin className="size-4 shrink-0" aria-hidden />{site.address}
              </p>
            </m.address>
          </div>

          <div className="relative p-6">
            <m.div
              variants={dividerVariants}
              className="pointer-events-none absolute inset-x-0 top-0 origin-center border-t border-dashed border-white/40"
              aria-hidden
            />

            <m.div variants={logoVariants} className="mb-5 pt-1">
              <Image
                src="/images/UASHE-white logo.png"
                alt="United Al Saqer"
                width={500}
                height={140}
                sizes="(max-width:640px) 256px, (max-width:1024px) 384px, 500px"
                className="mx-auto h-auto w-64 sm:w-96 lg:w-[500px]"
              />
            </m.div>

            <m.div variants={bannerWrapVariants} className="overflow-hidden rounded-2xl">
              <m.div variants={bannerDriveVariants}>
                <m.div style={{ scale: bannerScale }}>
                  <Image
                    src="/images/footer.webp"
                    alt=""
                    width={1600}
                    height={605}
                    sizes="(max-width:1440px) 100vw, 1360px"
                    className="h-32 w-full object-cover object-[60%_90%] sm:h-44 lg:h-60 lg:object-[50%_90%]"
                  />
                </m.div>
              </m.div>
            </m.div>
          </div>
        </m.div>
      </Container>
    </footer>
  );
}
