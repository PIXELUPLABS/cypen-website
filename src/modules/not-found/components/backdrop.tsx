"use client";

import dynamic from "next/dynamic";

/**
 * Next.js sends the 404 page along with every other page. Loading the art
 * separately keeps its thousands of characters out of them.
 */
const BackdropArt = dynamic(() => import("./backdrop-art"));

export function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="@container-size pointer-events-none absolute inset-0 -z-10 overflow-clip select-none"
    >
      <BackdropArt />
    </div>
  );
}
