import { Assistance, ContactHero, GetInTouch, RequestQuote } from "@/features/contact/ContactSections";

export const metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (<><ContactHero /><GetInTouch /><RequestQuote /><Assistance /></>);
}
