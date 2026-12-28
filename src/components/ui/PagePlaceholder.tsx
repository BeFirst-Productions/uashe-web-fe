import { Section } from "./Section";
import { Button } from "./Button";

export function PagePlaceholder({ title }: { title: string }) {
  return (
    <Section containerClassName="min-h-[40vh] space-y-6">
      <h1 className="font-display text-4xl font-semibold">{title}</h1>
      <p>This page is being built.</p>
      <Button href="/">Back to home</Button>
    </Section>
  );
}
