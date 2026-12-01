import Image from "next/image";
import type { SocialPost } from "@/data/portfolio";

/** Placeholder palettes, picked by `post.tone`. All are dark enough for white text. */
const TONES = [
  "from-[#2b3157] via-[#4b2a86] to-[#7b2cbf]",
  "from-[#12152b] via-[#2b2d6e] to-[#7b2cbf]",
  "from-[#1a1f3c] via-[#6a1fa8] to-[#c2007a]",
];

/**
 * Thumbnail for a company post. Shows the real creative when `post.image` is set,
 * otherwise a branded tile carrying the creative's headline, so the grid looks finished.
 */
export function PostThumb({ post, sizes }: { post: SocialPost; sizes: string }) {
  return (
    <div className="relative aspect-square w-full overflow-hidden bg-navy">
      {post.image ? (
        <Image
          src={post.image}
          alt={post.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden
          className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br ${
            TONES[post.tone % TONES.length]
          } p-5 text-white transition-transform duration-500 group-hover:scale-105`}
        >
          <span className="absolute -top-10 -right-10 size-44 rounded-full bg-white/10" />
          <span className="absolute -bottom-14 -left-10 size-40 rounded-full bg-white/10" />
          <span className="relative text-[10px] font-bold tracking-[0.25em] text-white/85 uppercase">
            ∞ Cryptiecraft
          </span>
          <span className="relative text-2xl leading-tight font-extrabold uppercase sm:text-[1.7rem]">
            {post.creative}
          </span>
          <span className="relative h-1 w-14 rounded-full bg-white/80" />
        </div>
      )}
    </div>
  );
}
