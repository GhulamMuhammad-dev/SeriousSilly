import Image from "next/image";
import type { Media } from "@/content/types";
import { Scene } from "@/components/scenes/Scene";
import { Play } from "./Play";
import { VideoPlayer } from "./VideoPlayer";

export function MediaBlock({ media, sizes = "100vw" }: { media: Media; sizes?: string }) {
  if (media.kind === "video") return <VideoPlayer video={media} />;

  return (
    <figure className="flex h-full flex-col">
      {media.kind === "image" ? (
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={sizes}
          className="h-auto w-full"
        />
      ) : (
        <Play className="flex grow flex-col">
          <div data-field={media.field} className={`relative aspect-[4/3] grow overflow-clip lg:aspect-auto lg:min-h-[30rem] ${media.field === "vanilla" ? "border-3 border-ink" : ""}`}>
            <Scene name={media.scene} className="absolute inset-0 size-full p-[14%] lg:p-20" />
          </div>
        </Play>
      )}
      {media.caption && <figcaption className="mt-3 type-caption text-quiet">{media.caption}</figcaption>}
    </figure>
  );
}
