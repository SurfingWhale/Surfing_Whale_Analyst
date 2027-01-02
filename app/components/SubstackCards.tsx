// app/components/SubstackCards.tsx
// Substack posts as cards. The list scrolls inside its own box, so twenty
// posts take no more of the page than four do.
import Image from "next/image";
import type { SubstackPost } from "@/app/lib/substack";

export function SubstackCards({ posts }: { posts: SubstackPost[] }) {
  return (
    <section aria-labelledby="substack-title">
      <h2 id="substack-title" className="text-[13px] font-medium text-fg mb-4">On Substack</h2>
      <div data-substack-box className="max-h-[70svh] overflow-y-auto border border-border rounded-lg p-3 sm:p-4">
        <ul className="grid gap-3 sm:gap-4 sm:grid-cols-2">
          {posts.map((post) => (
            <li key={post.url}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-md border border-border no-underline hover:border-fg-muted transition-colors duration-300"
              >
                {post.image && (
                  <span className="relative block aspect-[3/2] bg-border">
                    <Image src={post.image} alt="" fill sizes="(min-width: 640px) 320px, 90vw" className="object-cover" />
                  </span>
                )}
                <span className="flex flex-1 flex-col p-4">
                  {/* No cover: the title is the picture, so the card is not left hollow
                      beside a neighbour that has one. */}
                  <span
                    className={`font-medium tracking-[-0.02em] text-fg group-hover:underline underline-offset-4 decoration-1 ${
                      post.image ? "text-[15px] leading-[1.5]" : "text-[22px] sm:text-[26px] leading-[1.25] mb-2"
                    }`}
                  >
                    {post.title}
                  </span>
                  {post.excerpt && (
                    <span className="mt-1 text-[13px] leading-[1.7] text-fg-body line-clamp-3">{post.excerpt}</span>
                  )}
                  <span className="mt-auto pt-3 text-[11px] leading-[1.6] text-fg-muted">
                    {post.date &&
                      `${new Date(post.date).toLocaleDateString("en-GB", {
                        day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Jakarta",
                      })} · `}
                    Read on Substack ↗
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
