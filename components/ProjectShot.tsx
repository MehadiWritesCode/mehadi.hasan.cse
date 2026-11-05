"use client";

import { useState } from "react";

/** Screenshot that quietly disappears if the image file is missing. */
export default function ProjectShot({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <figure className="pix-frame pix-soft bg-white dark:bg-black p-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-auto block"
      />
      <figcaption className="text-[12px] text-black/55 dark:text-white/55 pt-2 px-1">
        {caption}
      </figcaption>
    </figure>
  );
}
