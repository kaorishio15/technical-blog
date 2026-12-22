import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Post } from "../data/posts";
import { formatPostDate } from "../lib/dates";

type FeaturedCarouselProps = {
  posts: Post[];
};

const SLIDE_MS = 5000;

function FeaturedSlide({ post }: { post: Post }) {
  return (
    <>
      {post.cover ? (
        <img
          src={post.cover}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-cream-deep" aria-hidden="true" />
      )}
      <div className="absolute inset-0 flex items-center px-6 md:px-12">
        <div className="mx-auto w-full max-w-6xl">
          <article className="max-w-md bg-paper p-5 shadow-lg md:p-6">
            <p className="text-[11px] font-medium tracking-[0.14em] text-ink-soft uppercase">
              {formatPostDate(post.date)}
              <span className="mx-2 text-accent">|</span>
              Featured
              {post.category && (
                <>
                  <span className="mx-2 text-accent">|</span>
                  {post.category}
                </>
              )}
            </p>
            <h1 className="mt-2 text-2xl leading-tight font-extrabold md:text-3xl">
              <Link to={`/posts/${post.slug}`}>{post.title}</Link>
            </h1>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
              {post.description}
            </p>
          </article>
        </div>
      </div>
    </>
  );
}

export default function FeaturedCarousel({ posts }: FeaturedCarouselProps) {
  const [index, setIndex] = useState(0);
  const count = posts.length;

  useEffect(() => {
    if (count <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setTimeout(() => {
      setIndex((current) => (current + 1) % count);
    }, SLIDE_MS);

    return () => window.clearTimeout(id);
  }, [count, index]);

  if (count === 0) return null;

  return (
    <section
      className="relative min-h-[16rem] overflow-hidden border-b border-black/5 bg-cream-deep sm:min-h-[18rem] md:min-h-[22rem]"
      aria-roledescription="carousel"
      aria-label="Featured posts"
    >
      {posts.map((slide, slideIndex) => {
        const active = slideIndex === index;
        return (
          <div
            key={slide.slug}
            className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none ${
              active
                ? "z-10 translate-y-0 scale-100 opacity-100"
                : "pointer-events-none z-0 translate-y-4 scale-[0.98] opacity-0"
            }`}
            aria-hidden={!active}
            inert={!active ? true : undefined}
          >
            <FeaturedSlide post={slide} />
          </div>
        );
      })}

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-5 z-20 flex flex-col items-center gap-3">
          <div className="flex items-center justify-center gap-2 rounded-full bg-paper/85 px-3 py-2 shadow-sm backdrop-blur-sm">
            {posts.map((slide, slideIndex) => (
              <button
                key={slide.slug}
                type="button"
                aria-label={`Show featured post ${slideIndex + 1}: ${slide.title}`}
                aria-current={slideIndex === index ? "true" : undefined}
                onClick={() => setIndex(slideIndex)}
                className={`h-2.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  slideIndex === index
                    ? "w-7 bg-accent"
                    : "w-2.5 bg-black/20 hover:bg-black/40"
                }`}
              />
            ))}
          </div>
          <div className="h-[2px] w-28 overflow-hidden bg-white/40">
            <div
              key={index}
              className="h-full origin-left animate-[featured-progress_5s_linear_forwards] bg-accent motion-reduce:animate-none"
            />
          </div>
        </div>
      )}
    </section>
  );
}
