import type { Metadata } from "next";
import AdmissionClient from "./AdmissionClient";

export const metadata: Metadata = {
  title: "Admission",
  description:
    "Apply for admission to Pankaj Tutorials — top coaching classes for SSC, HSC, ICSE, and CBSE in Nerul, Navi Mumbai. Fill in the form and our team will reach out to you.",
};

export default function Page() {
  return <AdmissionClient />;
}
