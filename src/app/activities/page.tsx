import type { Metadata } from "next";
import ActivitiesClient from "./ActivitiesClient";

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Explore the enriching activities at Pankaj Tutorials — class tests, cultural events, sports, and more for holistic student development.",
};

export default function Page() {
  return <ActivitiesClient />;
}
