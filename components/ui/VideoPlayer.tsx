"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { VideoMedia } from "@/content/types";
import { Icon } from "./Icon";

/** Shows a poster until asked to play, and pauses when scrolled away. */
export function VideoPlayer({ video }: { video: VideoMedia }) {
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = videoRef.current;
    if (!started || !element) return;
    element.focus();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [started]);

  return (
    <figure>
      <div data-field="ink" className="relative aspect-video overflow-clip">
        {started ? (
          <video
            ref={videoRef}
            className="size-full"
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            aria-label={video.title}
          >
            {video.captions && (
              <track kind="captions" src={video.captions} srcLang="en" label="English" default />
            )}
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="group absolute inset-0 focus-visible:-outline-offset-8"
          >
            <Image
              src={video.poster}
              alt=""
              fill
              sizes="(min-width: 64rem) 66vw, 100vw"
              className="object-cover"
            />
            <span className="button absolute bottom-4 left-4 group-hover:bg-lilac sm:bottom-6 sm:left-6">
              <Icon name="play" />
              <span className="max-sm:sr-only">Play {video.title}</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 max-w-[60ch] type-caption text-quiet">{video.description}</figcaption>
    </figure>
  );
}
