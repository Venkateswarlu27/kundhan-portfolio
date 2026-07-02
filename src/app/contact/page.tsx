import type { Metadata } from "next";
import { ContactPageContent } from "./ContactPageContent";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — open to Senior DE, AI/ML Engineering, and Staff Engineer roles.",
};

export default function Contact() {
  return <ContactPageContent />;
}
