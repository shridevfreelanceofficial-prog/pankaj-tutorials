import type { Metadata } from "next";
import AboutUsPage from "./AboutUsPage";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Pankaj Tutorials — a trusted educational institute in Nerul, Navi Mumbai dedicated to conceptual learning, academic excellence, and holistic student development.",
};

export default function Page() {
  return <AboutUsPage />;
}
