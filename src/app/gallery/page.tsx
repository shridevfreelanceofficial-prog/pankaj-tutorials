import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the photo gallery of Pankaj Tutorials — classroom photos, cultural events, sports activities, and student life at our coaching centre in Nerul, Navi Mumbai.",
};

export default function Page() {
  return <GalleryClient />;
}
