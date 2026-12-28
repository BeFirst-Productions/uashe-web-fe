# UASHE-LIFT website

    pnpm install
    pnpm dev        # http://localhost:3000
    pnpm build && pnpm start

## Structure
    src/app/(site)/       routes using the shared header and footer
    src/features/<name>/  one folder per page or module (sections + data)
    src/components/ui/    Container, Section, Button ...
    src/components/layout Header, Footer
    src/components/motion Reveal, Stagger, Parallax
    src/lib/motion.ts     animation presets
    src/config/site.ts    nav and contact details

## Add a page
1. Create src/features/about/ with its sections, each wrapped in <Section>.
2. Create src/app/(site)/about/page.tsx that composes them.
3. Add it to `nav` in src/config/site.ts if it belongs in the menu.

Areas with a different layout (e.g. admin) get their own route group, such as src/app/(admin)/.

## Animations
- Basic: <Reveal preset="fade">, CSS hover transitions
- Standard: preset "up" | "left" | "right", <Stagger> + <StaggerItem>
- Advanced: preset "zoom" | "clip", <Parallax>
