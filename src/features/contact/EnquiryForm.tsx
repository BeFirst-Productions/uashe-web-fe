"use client";
import { useState } from "react";
import { cubicBezier, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ChevronDown, CircleCheck, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { capacities, environments, fields, industries } from "./data";
import { buildWhatsappEnquiry, type EnquiryResult } from "./whatsapp";

const ease = cubicBezier(0.22, 1, 0.36, 1);

const control =
  "mt-1 block w-full rounded-xl border border-ink/15 bg-white px-3.5 py-2.5 text-sm font-normal text-ink transition-colors hover:border-navy/30 focus:border-blue focus:outline-2 focus:outline-blue/25";

function TextField({
  name,
  type = "text",
  required,
  placeholder,
}: {
  name: keyof typeof fields;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block text-xs font-semibold text-navy sm:text-sm">
      {fields[name]}
      {required && <span className="text-red"> *</span>}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        maxLength={150}
        className={control}
      />
    </label>
  );
}

function SelectField({
  name,
  placeholder,
  options,
}: {
  name: keyof typeof fields;
  placeholder: string;
  options: readonly string[];
}) {
  return (
    <label className="block text-xs font-semibold text-navy sm:text-sm">
      {fields[name]}
      <span className="relative mt-1 block">
        <select name={name} defaultValue="" className={`${control} mt-0 cursor-pointer appearance-none pr-9`}>
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-navy/60"
          aria-hidden
        />
      </span>
    </label>
  );
}

export function EnquiryForm() {
  const reduce = useReducedMotion();
  const [result, setResult] = useState<EnquiryResult | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = buildWhatsappEnquiry(new FormData(e.currentTarget));
    if (res.ok && !res.blocked && res.url) {
      window.open(res.url, "_blank", "noopener,noreferrer");
    }
    setResult(res);
  };

  if (result?.ok) {
    return (
      <m.div
        role="status"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease }}
        className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl bg-mist p-8 text-center sm:p-10"
      >
        <m.div
          initial={reduce ? false : { scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.05 }}
        >
          <CircleCheck className="mx-auto mb-4 size-14 fill-blue text-white" aria-hidden />
        </m.div>

        <span className="mb-3 block h-1 w-12 bg-red" aria-hidden />
        <h3 className="font-display text-3xl font-semibold text-navy">
          Enquiry Sent to WhatsApp.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/75">
          We’ve opened WhatsApp with your quote details so you can connect directly with our UAE sales team.
        </p>

        <div className="mt-7 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => setResult(null)}
            className="rounded-xl bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue"
          >
            Send Another Enquiry
          </button>

          {!result.blocked && result.url && (
            <p className="text-xs text-ink/60">
              Not redirected?{" "}
              <a
                href={result.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-blue underline-offset-2 hover:underline"
              >
                <span>Open WhatsApp</span>
                <ExternalLink className="size-3" aria-hidden />
              </a>
            </p>
          )}
        </div>
      </m.div>
    );
  }

  return (
    <m.form
      onSubmit={handleSubmit}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: 0.08, ease }}
      className="flex h-full flex-col justify-between space-y-5 rounded-3xl bg-mist p-6 sm:p-8"
    >
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="name" required placeholder="Your full name" />
        <TextField name="company" placeholder="Company or organization" />
        <TextField name="phone" type="tel" required placeholder="+971 50 000 0000" />
        <TextField name="email" type="email" required placeholder="you@company.com" />
        <SelectField name="industry" placeholder="Select industry" options={industries} />
        <SelectField name="capacity" placeholder="Select capacity" options={capacities} />
        <SelectField name="environment" placeholder="Select environment" options={environments} />
        <TextField name="height" placeholder="e.g. 4.5 m / Triplex mast" />
      </div>

      <label className="block text-xs font-semibold text-navy sm:text-sm">
        {fields.message}
        <textarea
          name="message"
          rows={3}
          maxLength={3000}
          placeholder="Model preference, attachments, quantity, or delivery location..."
          className={control}
        />
      </label>

      {result && !result.ok && (
        <p role="alert" className="text-sm font-semibold text-red">
          {result.error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <Button type="submit">Send via WhatsApp</Button>
        <span className="text-xs text-ink/55">Opens formatted WhatsApp quote summary</span>
      </div>
    </m.form>
  );
}
