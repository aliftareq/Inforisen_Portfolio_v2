import type { Metadata } from "next";

import { ContactPage } from "./_components/contact-page";

export const metadata: Metadata = {
  title: "Contact Us | Inforisen",
  description:
    "Get in touch with Inforisen to discuss your project, budget, and timeline. Our team offers dedicated support from planning through delivery.",
};

export default function ContactRoutePage() {
  return <ContactPage />;
}