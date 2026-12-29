import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ArticleCard from "@/components/common/cards/articleCard";
import Rosettes from "@/components/common/rosettes";
import { getPosts, langOf } from "@/lib/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles and novels by Senura Perera: web development, travel, wildlife, and original fiction in Sinhala.",
};

// Check the blog for new posts at most once an hour.
export const revalidate = 3600;

function Unavailable() {
  return (
    <p className="mt-6 text-[18px] text-bark-soft">
      These posts can&apos;t be loaded right now. Please check back soon.
    </p>
  );
}

export default async function BlogPage() {
  const [articles, novels] = await Promise.all([
    getPosts("articles"),
    getPosts("novels"),
  ]);

  return (
    <main>
      <div className="shell py-14 lg:py-20">
        <h1 className="font-display text-[42px] font-bold leading-tight tracking-[-0.03em] md:text-[60px]">
          Blog
        </h1>
        <p className="mt-4 max-w-[60ch] text-[18px] leading-relaxed text-bark-soft">
          I write about web development, travel, and wildlife, and I share my
          own novels in Sinhala.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#articles" className="btn btn-green">
            Articles
          </a>
          <a href="#novels" className="btn btn-green">
            Novels
          </a>
        </div>

        <section id="articles" className="mt-16">
          <h2 className="section-title">Articles</h2>
          {articles.length === 0 && <Unavailable />}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((post) => (
              <ArticleCard key={post.href} post={post} />
            ))}
          </div>
        </section>
      </div>

      <section id="novels" className="bg-lichen-deep py-20 lg:py-28">
        <div className="shell">
          <h2 className="section-title">Novels</h2>
          {novels.length === 0 && <Unavailable />}
          <ul className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {novels.map((novel) => (
              <li key={novel.href} className="on-dark max-w-[300px]">
                <Link
                  href={novel.href}
                  className="group relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-[6px_18px_18px_6px] border-l-[10px] border-canopy-deep bg-canopy p-6 text-white"
                >
                  <Rosettes className="absolute inset-0 h-full w-full text-canopy-light [mask-image:linear-gradient(to_bottom,transparent_45%,black)]" />
                  <span className="relative">
                    <span
                      lang={langOf(novel.title)}
                      className="block font-display text-[28px] font-bold leading-[1.4]"
                    >
                      {novel.title}
                    </span>
                    <span className="mt-3 block text-[16px] text-mist">
                      Senura Perera
                    </span>
                  </span>
                  <span className="relative flex items-center gap-2 self-start rounded-full bg-sprout px-4 py-2 font-semibold text-canopy-deep group-hover:bg-sprout-light">
                    Read novel
                    <ArrowRight size={20} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
