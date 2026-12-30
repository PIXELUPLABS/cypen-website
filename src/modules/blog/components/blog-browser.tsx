"use client";

import { useState } from "react";
import { archivedPosts, featuredPost, latestPosts } from "../blog.content";
import type { Topic } from "../blog.types";
import { ArchiveSection } from "./archive-section";
import { FeaturedPost } from "./featured-post";
import { PostCard } from "./post-card";
import { TopicFilters } from "./topic-filters";

/** The articles, narrowed down by the topic buttons above them. */
export function BlogBrowser() {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [hasFiltered, setHasFiltered] = useState(false);

  const matches = (post: { topic: Topic }) => !topic || post.topic === topic;
  const isFeaturedShown = matches(featuredPost);
  const latest = latestPosts.filter(matches);
  const archived = archivedPosts.filter(matches);

  return (
    <>
      <TopicFilters
        selected={topic}
        onSelect={(next) => {
          setTopic(next);
          setHasFiltered(true);
        }}
        count={(isFeaturedShown ? 1 : 0) + latest.length + archived.length}
      />
      <div className="mt-[38px] dash-x-fit text-white/25 [--dash-length:6px] [--dash-period:8px] max-lg:hidden" />
      {/* A new key replaces the list, so it fades in after each choice. */}
      <div
        key={topic}
        className={`mt-10 lg:mt-[18px] ${hasFiltered ? "transition-opacity duration-400 ease-out starting:opacity-0" : ""}`}
      >
        {isFeaturedShown && <FeaturedPost post={featuredPost} />}
        {latest.length > 0 && (
          <ul className="mt-10 grid gap-12 first:mt-0 md:grid-cols-3 md:gap-6 lg:mt-[156px] lg:grid-cols-[repeat(3,281px)] lg:gap-[clamp(40px,calc((100%-843px)/2),180px)] lg:first:mt-10">
            {latest.map((post) => (
              <li key={post.accent}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        )}
        {archived.length > 0 && (
          <ArchiveSection
            posts={archived}
            className="mt-[39.5px] first:mt-0 lg:mt-[130px] lg:first:mt-16"
          />
        )}
      </div>
    </>
  );
}
