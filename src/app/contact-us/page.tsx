import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Pankaj Tutorials. Visit us at Nerul, Navi Mumbai or call 09819713137. Send an inquiry and our team will respond promptly.",
};

export default function Page() {
  return <ContactClient />;
}
