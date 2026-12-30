import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/config/site";
import { EnquiryForm } from "./EnquiryForm";
import { QuoteDispatchVisual } from "./QuoteDispatchVisual";

const h2 = "font-display text-3xl font-semibold text-navy lg:text-5xl";
const tel = `tel:${site.phone.replaceAll(" ", "")}`;
const mail = `mailto:${site.email}`;

export function ContactHero() {
  return (
    <section>
      <Container>
        <div className="relative flex min-h-[520px] items-center overflow-hidden rounded-3xl bg-navy">
          <Image src="/images/products/engineered.webp" alt="UASHE-LIFT forklift at a container port" fill preload sizes="(max-width:1440px) 100vw, 1360px" className="object-cover object-[65%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
          <div className="relative max-w-xl space-y-4 p-6 text-white lg:p-10">
            <p className="flex items-center gap-3 text-red">Contact Us <span className="h-px w-16 bg-red" aria-hidden /></p>
            <AnimatedHeading as="h1" onLoad className="text-4xl font-bold leading-tight sm:text-6xl" lines={[{ text: "Tell Us What You" }, { text: "Need to Lift.", className: "text-red" }]} />
            <p>Looking for a dependable forklift solution for your business? Whether you need equipment for warehouse operations, manufacturing, logistics, construction, ports, or heavy industrial applications, our team is ready to assist.</p>
            <p>Share your requirements with us, and we will help you identify a suitable UASHE-LIFT model.</p>
            <Button href="#enquiry" tone="red">Send an Enquiry</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function GetInTouch() {
  const card = "h-full space-y-3 rounded-2xl bg-navy p-6 text-white";
  return (
    <Section>
      <SectionLabel index="01">Get in Touch</SectionLabel>
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal>
          <AnimatedHeading className={h2} lines={[{ text: "Let’s Discuss Your" }, { text: "Equipment Requirements." }]} />
          <p className="mt-4 max-w-md">Our sales team is available to assist with product information, model selection, specifications, and quotation requests.</p>
        </Reveal>
        <Stagger className="grid gap-5 sm:grid-cols-2">
          <StaggerItem><div className={card}>
            <h3 className="text-xl font-semibold">Sales Enquiries</h3>
            <a href={tel} className="flex gap-2 text-sm"><Phone className="size-4 shrink-0 text-red" aria-hidden />{site.phone}</a>
            <a href={mail} className="flex gap-2 text-sm"><Mail className="size-4 shrink-0 text-red" aria-hidden />{site.email}</a>
          </div></StaggerItem>
          <StaggerItem><div className={card}>
            <h3 className="text-xl font-semibold">Head Office</h3>
            <address className="flex gap-2 text-sm not-italic"><MapPin className="size-4 shrink-0 text-red" aria-hidden /><span>United Al Saqer Heavy Equipment L.L.C.<br />P.O. Box 46468,<br />Mussafah, Abu Dhabi,<br />United Arab Emirates.</span></address>
          </div></StaggerItem>
        </Stagger>
      </div>
    </Section>
  );
}

export function RequestQuote() {
  return (
    <Section id="enquiry" className="scroll-mt-20">
      <SectionLabel index="02">Request a Quote</SectionLabel>
      <AnimatedHeading className={h2} lines={[{ text: "Find the Right Equipment for Your Operation." }]} />
      <p className="mb-8 mt-3 max-w-2xl">Select your requirements below to generate a structured quote summary and send it directly to our sales team via WhatsApp.</p>
      <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
        <div className="order-2 lg:order-1">
          <QuoteDispatchVisual />
        </div>
        <div className="order-1 lg:order-2">
          <EnquiryForm />
        </div>
      </div>
    </Section>
  );
}

export function Assistance() {
  return (
    <Section>
      <SectionLabel index="03">Need Assistance?</SectionLabel>
      <Reveal preset="zoom">
        <div className="relative overflow-hidden rounded-3xl bg-navy text-white">
          <Image src="/images/solutions/cta.webp" alt="" fill sizes="(max-width:1440px) 100vw, 1360px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/20" />
          <div className="relative space-y-4 p-6 lg:p-10">
            <AnimatedHeading className="font-display text-3xl font-semibold lg:text-5xl" lines={[{ text: "Our Team Is Ready to Help." }]} />
            <p className="max-w-xl">Not sure which forklift is suitable for your application? Speak with our team to discuss your load capacity, lifting height, working environment, and equipment requirements.</p>
            <p className="flex flex-wrap gap-x-8 gap-y-2 font-semibold"><a href={tel}>Call Us: {site.phone}</a><a href={mail}>Email Us: {site.email}</a></p>
            <a href={mail} className="inline-block rounded-full bg-amber-400 px-6 py-2.5 text-sm text-ink transition-transform hover:-translate-y-0.5">Contact Sales Team</a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
