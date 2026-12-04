import Image from "next/image";
import type { ReactNode } from "react";
import type { PostBlock, PostImage } from "@/lib/posts";

/** Turns `[label](https://...)` inside paragraph text into links. */
function withLinks(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\(https?:[^)\s]+\))/).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\((.+)\)$/);
    if (!match) return part;
    return (
      <a
        key={i}
        href={match[2]}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-fg underline decoration-accent/50 decoration-1 underline-offset-4 transition-colors hover:decoration-accent-bright"
      >
        {match[1]}
      </a>
    );
  });
}

function Frame({
  caption,
  children,
}: {
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-raised">
      {children}
      {caption && (
        <figcaption className="border-t border-border px-4 py-2.5 font-sans text-[0.625rem] uppercase tracking-[0.18em] text-subtle">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Figure({ image, sizes }: { image: PostImage; sizes: string }) {
  return (
    <Frame caption={image.caption}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        quality={90}
        className="block h-auto w-full"
      />
    </Frame>
  );
}

export function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="space-y-6 text-[1.0625rem] leading-[1.75] text-muted">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={i}
                className="pt-4 font-display text-[1.375rem] font-semibold leading-[1.25] tracking-[-0.02em] text-fg"
              >
                {block.text}
              </h2>
            );
          case "ul":
            return (
              <ul key={i} className="space-y-2.5">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1 before:rounded-full before:bg-border-strong"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-2 border-accent pl-5 font-display text-[1.375rem] font-medium leading-[1.35] tracking-[-0.015em] text-fg"
              >
                {block.text}
              </blockquote>
            );
          case "image":
            if (block.small) {
              return (
                <div key={i} className="mx-auto max-w-60 py-2">
                  <Figure image={block} sizes="15rem" />
                </div>
              );
            }
            return (
              <div key={i} className={block.wide ? "py-2 lg:-mx-24" : "py-2"}>
                <Figure
                  image={block}
                  sizes={
                    block.wide
                      ? "(min-width: 1024px) 54rem, (min-width: 768px) 42rem, calc(100vw - 2.5rem)"
                      : "(min-width: 768px) 42rem, calc(100vw - 2.5rem)"
                  }
                />
              </div>
            );
          case "video":
            return (
              <div key={i} className={block.wide ? "py-2 lg:-mx-24" : "py-2"}>
                <Frame caption={block.caption}>
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={block.poster}
                    width={block.width}
                    height={block.height}
                    aria-label={block.label}
                    className="block h-auto w-full"
                  >
                    <source src={block.src} type="video/mp4" />
                  </video>
                </Frame>
              </div>
            );
          case "gallery":
            return (
              <div key={i} className="grid gap-4 py-2 sm:grid-cols-2">
                {block.images.map((image) => (
                  <Figure
                    key={image.src}
                    image={image}
                    sizes="(min-width: 768px) 21rem, calc(100vw - 2.5rem)"
                  />
                ))}
              </div>
            );
          case "code":
            return (
              <pre
                key={i}
                className="overflow-x-auto rounded-lg border border-border bg-raised px-4 py-3.5 font-mono text-[0.8125rem] leading-[1.6] text-fg"
              >
                <code>{block.code}</code>
              </pre>
            );
          default:
            return <p key={i}>{withLinks(block.text)}</p>;
        }
      })}
    </div>
  );
}
