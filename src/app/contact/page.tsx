import { ContactScreen } from "@/components/contact/ContactScreen";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yanisa P. | Contact",
  description: "Get in touch with Yanisa Poongthaisong.",
};

export default function ContactPage() {
  return <ContactScreen />;
}
