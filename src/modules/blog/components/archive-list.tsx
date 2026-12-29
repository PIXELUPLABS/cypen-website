"use client";

import { useState } from "react";
import type { ArchivedPost } from "../blog.types";
import { ArchiveHighlight } from "./archive-highlight";
import { ArchiveRow } from "./archive-row";

/** Pointing at a row or focusing it lights it up. */
export function ArchiveList({ posts }: { posts: readonly ArchivedPost[] }) {
  const [lit, setLit] = useState({ row: 0, isOpen: false, isSwitching: false });

  const light = (row: number) =>
    setLit((lit) =>
      lit.isOpen && lit.row === row
        ? lit
        : { row, isOpen: true, isSwitching: lit.isOpen },
    );
  const close = () =>
    setLit((lit) => ({ ...lit, isOpen: false, isSwitching: false }));

  return (
    <div
      className="relative isolate max-lg:mt-6"
      onPointerLeave={close}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <ArchiveHighlight posts={posts} {...lit} />
      <ul>
        {posts.map((post, index) => (
          <ArchiveRow
            key={post.slug}
            post={post}
            isLit={lit.isOpen && lit.row === index}
            onLight={() => light(index)}
          />
        ))}
      </ul>
    </div>
  );
}
