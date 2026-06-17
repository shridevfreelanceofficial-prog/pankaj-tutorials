import { notFound } from "next/navigation";
import { activities } from "@/data/activities";
import ActivityPageClient from "./ActivityPageClient";

export function generateStaticParams() {
  return activities.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const activity = activities.find((a) => a.slug === slug);
  if (!activity) return {};
  return {
    title: `${activity.title} | Pankaj Tutorials Activities`,
    description: activity.description,
  };
}

export default async function ActivityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const activity = activities.find((a) => a.slug === slug);
  if (!activity) notFound();

  return <ActivityPageClient activity={activity} />;
}
