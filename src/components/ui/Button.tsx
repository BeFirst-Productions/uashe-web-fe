import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";

type Props = { children: React.ReactNode; href?: string; tone?: "navy" | "red"; type?: "submit" };

export function Button({ children, href, tone = "navy", type }: Props) {
  const fill = tone === "red" ? "bg-red" : "bg-navy";
  const inner = (
    <>
      <span className={clsx("flex h-11 items-center rounded-xl px-5 text-sm", fill)}>{children}</span>
      <span className={clsx("grid size-11 place-items-center rounded-xl transition-transform group-hover:rotate-45", fill)}>
        <ArrowUpRight className="size-5" aria-hidden />
      </span>
    </>
  );
  const cls = "group inline-flex w-fit items-center gap-0.5 text-white";
  return href ? <Link href={href} className={cls}>{inner}</Link> : <button type={type ?? "button"} className={cls}>{inner}</button>;
}
