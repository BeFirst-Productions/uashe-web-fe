"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ChevronDown, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" className="shrink-0"><Image src="/images/logo.webp" alt="United Al Saqer Heavy Equipment" width={240} height={67} loading="eager" sizes="(max-width:640px) 160px, (max-width:1024px) 208px, 240px" className="h-auto w-40 sm:w-52 lg:w-60" /></Link>
        <nav aria-label="Main" className={clsx("absolute inset-x-0 top-20 flex-col gap-1 bg-white p-4 shadow-lg lg:static lg:flex lg:flex-row lg:p-0 lg:shadow-none", open ? "flex" : "hidden")}>
          {site.nav.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={path === l.href ? "page" : undefined}
              className={clsx("rounded-lg px-3 py-1.5 text-sm transition-colors", path === l.href ? "bg-navy text-white" : "text-navy hover:bg-mist")}>
              {l.label}
            </Link>
          ))}
          <div className="mt-2 border-t border-mist pt-3 md:hidden" onClick={() => setOpen(false)}>
            <Button href="/quote">Get A Quote</Button>
          </div>
        </nav>
        <div className="flex items-center gap-4">
          {/* Static until the Arabic locale is added */}
          <span className="hidden items-center gap-1 text-sm md:flex">EN <ChevronDown className="size-4" aria-hidden /></span>
          <div className="hidden md:block">
            <Button href="/quote">Get A Quote</Button>
          </div>
          <button type="button" className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </Container>
    </header>
  );
}
