import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import ArticleCard from "@/components/common/cards/articleCard";
import { getPosts, langOf } from "@/lib/data/blog";

export default async function BlogSection() {
  const [articles, novels] = await Promise.all([
    getPosts("articles"),
    getPosts("novels"),
  ]);
  if (articles.length === 0 && novels.length === 0) return null;

  return (
    <section id="blog" className="py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="section-title">From my blog</h2>
          <Link href="/blog" className="btn btn-green">
            Read the blog
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>

        {articles.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((post) => (
              <ArticleCard key={post.href} post={post} />
            ))}
          </div>
        )}

        {novels.length > 0 && (
          <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_2fr] lg:gap-6">
            <h3 className="font-display text-[26px] font-bold leading-snug">
              My novels in Sinhala
            </h3>
            <ul>
              {novels.slice(0, 3).map((novel) => (
                <li key={novel.href} className="border-t border-line last:border-b">
                  <Link
                    href={novel.href}
                    className="flex min-h-[44px] items-center gap-4 py-5 text-[20px] font-semibold underline-offset-4 hover:underline"
                  >
                    <BookOpen className="shrink-0 text-moss" aria-hidden="true" />
                    <span lang={langOf(novel.title)} className="min-w-0 flex-1">
                      {novel.title}
                    </span>
                    <ArrowRight
                      size={20}
                      className="shrink-0 text-moss"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
