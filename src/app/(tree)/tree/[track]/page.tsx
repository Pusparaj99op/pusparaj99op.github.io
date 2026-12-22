import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ResumeView from "@/components/tree/resume-view";
import { getResumeTrack, RESUME_TRACK_SLUGS } from "@/data/resume-tracks";

export function generateStaticParams() {
  return RESUME_TRACK_SLUGS.map((track) => ({ track }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string }>;
}): Promise<Metadata> {
  const { track } = await params;
  const data = getResumeTrack(track);
  if (!data) return {};

  return {
    title: data.trackBadge ?? data.headline ?? data.name,
    description: data.description,
    openGraph: {
      title: `${data.trackBadge ?? data.name} | ${data.name}`,
      description: data.description,
      type: "profile",
    },
  };
}

export default async function ResumeTrackPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track } = await params;
  const data = getResumeTrack(track);
  if (!data) notFound();

  return <ResumeView data={data} />;
}
