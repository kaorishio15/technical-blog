import { useState, useMemo } from "react";
import { posts, featuredPosts } from "../data/posts";
import PostCard from "../components/PostCard";
import FeaturedCarousel from "../components/FeaturedCarousel";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("None");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const { categories, topics } = useMemo(() => {
    const categorySet = new Set<string>();
    const topicSet = new Set<string>();
    posts.forEach((post) => {
      if (post.category) categorySet.add(post.category);
      post.tags?.forEach((tag) => topicSet.add(tag));
    });
    const categories = Array.from(categorySet).sort((a, b) =>
      a.localeCompare(b),
    );
    const topics = Array.from(topicSet)
      .filter((tag) => !categorySet.has(tag))
      .sort((a, b) => a.localeCompare(b));
    return { categories, topics };
  }, []);

  // Filter posts based on selected category (None shows all posts)
  const filteredPosts = useMemo(() => {
    if (selectedCategory === "None") return posts;
    return posts.filter(
      (p) =>
        p.category?.toLowerCase() === selectedCategory.toLowerCase() ||
        p.tags?.some((t) => t.toLowerCase() === selectedCategory.toLowerCase())
    );
  }, [selectedCategory]);

  return (
    <main className="pb-20">
      {featuredPosts.length > 0 && selectedCategory === "None" && (
        <FeaturedCarousel posts={featuredPosts} />
      )}

      <section id="latest" className="mx-auto mt-6 max-w-6xl scroll-mt-20 px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-ink-soft uppercase">
              Browse and read the latest stuff
            </p>
            <h2 className="mt-2 text-3xl font-extrabold">Latest Stories</h2>
          </div>

          {/* View Controls: Grid/List Toggle & Categories */}
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2">
              <span className="text-[11px] font-semibold tracking-[0.14em] text-ink-soft uppercase">
                Filter
              </span>
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className="max-w-[16rem] border border-black/10 bg-paper px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-ink uppercase"
              >
                <option value="None">All posts</option>
                <optgroup label="Categories">
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Topics">
                  {topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>
            {/* View Mode Toggle */}
            <div className="inline-flex border border-black/10 bg-paper p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase transition ${
                  viewMode === "grid"
                    ? "bg-accent text-white"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase transition ${
                  viewMode === "list"
                    ? "bg-accent text-white"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                List
              </button>
            </div>
          </div>
        </div>

        {/* Posts Rendering */}
        {filteredPosts.length === 0 ? (
          <p className="mt-10 text-sm text-ink-soft">
            No posts found for this category.
          </p>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3"
                : "mt-10 flex flex-col gap-10"
            }
          >
            {filteredPosts.map((post) => (
              <PostCard key={post.slug} post={post} viewMode={viewMode} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}