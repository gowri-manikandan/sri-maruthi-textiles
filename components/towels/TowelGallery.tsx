"use client";

import { useState } from "react";
import Image from "next/image";
import { fill } from "@/lib/i18n";

type Photo = { src: string; label: string };

/**
 * Main towel photo on a white 4:5 frame. Thumbnails appear only when a towel
 * has more than one photo (flat and close-up shots are added later), so a
 * towel with just its folded photo shows no empty slots.
 */
export default function TowelGallery({
  photos,
  name,
  badge,
  t,
}: {
  photos: Photo[];
  name: string;
  badge: string;
  t: { photosLabel: string; showPhoto: string };
}) {
  const [index, setIndex] = useState(0);
  const current = photos[index] ?? photos[0];

  return (
    <div>
      <div className="relative rounded-panel border border-border bg-white p-6 min-[560px]:p-9">
        <span className="absolute left-5 top-5 rounded-pill bg-cream px-3 py-1 text-[13px] font-semibold text-ink">
          {badge}
        </span>
        <Image
          src={current.src}
          alt={`${name}, ${current.label}`}
          width={1000}
          height={1250}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1240px) 560px, (min-width: 960px) 45vw, 92vw"
          className="block aspect-[4/5] w-full object-contain"
        />
      </div>
      {photos.length > 1 && (
        <div role="group" aria-label={t.photosLabel} className="mt-3.5 flex gap-3">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              aria-pressed={i === index}
              aria-label={fill(t.showPhoto, { label: photo.label })}
              onClick={() => setIndex(i)}
              className={`w-[88px] cursor-pointer rounded-input border-[1.5px] bg-white p-1.5 ${
                i === index ? "border-ink" : "border-border-strong"
              }`}
            >
              <Image
                src={photo.src}
                alt=""
                width={160}
                height={200}
                sizes="88px"
                className="block aspect-[4/5] w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
