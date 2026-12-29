import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
          I write about web development, travel, and wildlife, and I share my own
          novels in Sinhala.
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
              <article
                key={post.href}
                className="group relative flex flex-col overflow-hidden rounded-[20px] bg-leaf"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-lichen-deep">
                  {post.image && (
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 380px, (min-width: 600px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[15px] font-medium text-moss">
                    {post.category}, {post.date}
                  </p>
                  <h3
                    lang={langOf(post.title)}
                    className="mt-2 font-display text-[23px] font-bold leading-snug"
                  >
                    {/* The link covers the whole card. */}
                    <Link
                      href={post.href}
                      className="after:absolute after:inset-0"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  {post.excerpt && (
                    <p
                      lang={langOf(post.excerpt)}
                      className="mt-3 line-clamp-4 text-[17px] leading-relaxed text-bark-soft"
                    >
                      {post.excerpt}
                    </p>
                  )}
                  <p
                    aria-hidden="true"
                    className="mt-auto flex items-center gap-2 pt-5 font-semibold text-moss underline-offset-4 group-hover:underline"
                  >
                    Read article
                    <ArrowRight size={20} />
                  </p>
                </div>
              </article>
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
                  <span className="relative flex items-center gap-2 self-start rounded-full bg-sprout px-4 py-2 font-semibold text-canopy-deep transition-colors group-hover:bg-sprout-light">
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
