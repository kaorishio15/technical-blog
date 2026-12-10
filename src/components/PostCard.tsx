import { Link } from "react-router-dom";
import type { Post } from "../data/posts";
import { formatPostDate } from "../lib/dates";
import Cover from "./Cover";

type PostCardProps = {
  post: Post;
  viewMode?: "grid" | "list";
};

function PostMeta({ post, className = "" }: { post: Post; className?: string }) {
  const extraTag =
    post.tags[0] && post.tags[0] !== post.category ? post.tags[0] : null;

  return (
    <p
      className={`flex flex-wrap items-baseline gap-x-2 text-[11px] font-medium tracking-[0.14em] text-ink-soft uppercase ${className}`}
    >
      <span className="whitespace-nowrap">{formatPostDate(post.date)}</span>
      {(post.category || extraTag) && (
        <span className="inline-flex max-w-full flex-wrap items-baseline gap-x-2">
          {post.category && (
            <>
              <span className="text-accent">|</span>
              <span>{post.category}</span>
            </>
          )}
          {extraTag && (
            <>
              <span className="text-accent">|</span>
              <span>{extraTag}</span>
            </>
          )}
        </span>
      )}
    </p>
  );
}

export default function PostCard({ post, viewMode = "grid" }: PostCardProps) {
  if (viewMode === "list") {
    return (
      <article className="grid gap-6 sm:grid-cols-12 sm:items-center">
        <div className="sm:col-span-5 md:col-span-4">
          <Link to={`/posts/${post.slug}`} className="relative block">
            <Cover src={post.cover} alt="" />
          </Link>
        </div>

        <div className="sm:col-span-7 md:col-span-8">
          <PostMeta post={post} />

          <h3 className="mt-2 text-xl font-bold text-ink">
            <Link to={`/posts/${post.slug}`} className="hover:text-accent">
              {post.title}
            </Link>
          </h3>

          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-soft">
            {post.description}
          </p>

          <Link
            to={`/posts/${post.slug}`}
            className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] text-accent uppercase"
          >
            Read more
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article>
      <Link to={`/posts/${post.slug}`} className="relative block">
        <Cover src={post.cover} alt="" />
        <h3 className="absolute bottom-0 left-0 max-w-[92%] bg-paper px-4 py-3 text-[1.05rem] leading-snug font-bold text-ink">
          {post.title}
        </h3>
      </Link>

      <PostMeta post={post} className="mt-4" />

      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-soft">
        {post.description}
      </p>

      <Link
        to={`/posts/${post.slug}`}
        className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] text-accent uppercase"
      >
        Read more
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}