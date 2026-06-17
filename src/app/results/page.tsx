import type { Metadata } from "next";
import ResultsClient from "./ResultsClient";

export const metadata: Metadata = {
  title: "Results",
  description:
    "See the outstanding board exam results of Pankaj Tutorials students — SSC, HSC, ICSE, and CBSE toppers from Nerul, Navi Mumbai.",
};

export default function Page() {
  return <ResultsClient />;
}
