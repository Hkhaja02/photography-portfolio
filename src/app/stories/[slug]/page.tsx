import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAdjacentStories,
  getAllStories,
  getStoryBySlug,
} from "@/lib/media";
import { StoryScreeningClient } from "@/components/StoryScreeningClient";

interface StoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllStories().map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) return { title: "Story Not Found" };

  return {
    title: story.title,
    description: story.subtitle || story.directorNote,
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) notFound();

  const { next } = getAdjacentStories(slug);

  return <StoryScreeningClient story={story} nextStory={next} />;
}
