import Link from "next/link";
import { blogPosts } from "@/app/data/blog";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#f3eadf]">
      <div className="max-w-5xl mx-auto px-6 py-24">

        {/* TITLE */}
        <h1 className="text-4xl font-semibold text-center text-black">
          Blog
        </h1>

        {/* BLOG LIST */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="
                bg-[#FFFEFA]
                rounded-2xl
                p-8
                border border-black/5
                shadow-[0_10px_30px_rgba(0,0,0,0.08)]
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)]
                flex flex-col
              "
            >
              {/* DATE */}
              <p className="text-xs text-[#8a7f73]">
                {post.date}
              </p>

              {/* TITLE */}
              <h2 className="mt-3 text-lg font-semibold text-black">
                {post.title}
              </h2>

              {/* EXCERPT */}
              <p className="mt-4 text-sm leading-7 text-[#5a524a] flex-grow">
                {post.excerpt}
              </p>

              {/* READ MORE */}
              <Link
                href={`/blog/${post.slug}`}
                className="
                  inline-flex items-center gap-2 mt-6
                  text-sm font-semibold text-black
                  hover:underline
                "
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>

      </div>
    </main>
  );
}
