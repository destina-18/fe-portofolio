import { blogPosts } from '../../data/blog';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

interface Params {
  slug: string;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((post) => post.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#f3eadf] flex items-center justify-center">
        <p className="text-black font-semibold">Post not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f3eadf]">
      {/* Container dibuat lebih ramping (max-w-3xl) agar nyaman dibaca */}
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">

        {/* BACK LINK */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 mb-10 text-sm font-medium text-[#5a524a] hover:text-black transition-colors"
        >
          <span>←</span> Back to Blog
        </Link>

        {/* HEADER */}
        <header className="mb-12 border-b border-black/5 pb-8">
          <h1 className="text-4xl font-bold mb-4 text-black tracking-tight leading-tight">
            {post.title}
          </h1>
          <p className="text-[#8a7f73] text-sm">
            Published on {post.date}
          </p>
        </header>

        <article className="prose prose-stone prose-lg max-w-none 
          prose-headings:text-black prose-p:text-[#4a443e] prose-li:text-[#4a443e]
          prose-strong:text-black prose-headings:font-semibold">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </article>

      </div>
    </div>
  );
}