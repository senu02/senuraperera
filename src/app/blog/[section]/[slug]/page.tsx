import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getPost, getPosts, isBlogSection, langOf } from "@/lib/data/blog";

type Props = { params: Promise<{ section: string; slug: string }> };

// Pick up edits to a post at most once an hour.
export const revalidate = 3600;

export async function generateStaticParams() {
  const [articles, novels] = await Promise.all([
    getPosts("articles"),
    getPosts("novels"),
  ]);
  return [
    ...articles.map(({ slug }) => ({ section: "articles", slug })),
    ...novels.map(({ slug }) => ({ section: "novels", slug })),
  ];
}

async function loadPost(params: Props["params"]) {
  const { section, slug } = await params;
  if (!isBlogSection(section)) notFound();
  const post = await getPost(section, slug);
  if (!post) notFound();
  return { section, post };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post } = await loadPost(params);
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: post.href },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: post.href,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { section, post } = await loadPost(params);
  const posts = await getPosts(section);
  const index = posts.findIndex(({ slug }) => slug === post.slug);
  const next = index >= 0 ? posts[index + 1] : undefined;
  const backHref = `/blog#${section}`;

  return (
    <main className="mx-auto w-[min(100%-40px,740px)] py-10 lg:py-14">
      <Link
        href={backHref}
        className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-moss underline-offset-4 hover:underline"
      >
        <ArrowLeft size={20} aria-hidden="true" />
        All {section}
      </Link>

      <article className="mt-6">
        <h1
          lang={langOf(post.title)}
          className="font-display text-[34px] font-bold leading-[1.25] text-balance md:text-[48px]"
        >
          {post.title}
        </h1>
        <p className="mt-4 text-[17px] text-bark-soft">
          {section === "articles" ? `${post.category}, ${post.date}` : post.date}
        </p>

        {post.image && (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[70px_16px_70px_16px] bg-lichen-deep">
            <Image
              src={post.image}
              alt=""
              fill
              preload
              sizes="(min-width: 780px) 740px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <div
          lang={langOf(post.content)}
          className="post-body mt-10"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>

      <nav aria-label="More posts" className="mt-14 border-t border-line pt-8">
        {next ? (
          <Link href={next.href} className="group block">
            <span className="text-[17px] text-bark-soft">Read next</span>
            <span
              lang={langOf(next.title)}
              className="mt-1 flex items-center justify-between gap-6 font-display text-[23px] font-bold leading-snug underline-offset-4 group-hover:underline"
            >
              {next.title}
              <ArrowRight className="shrink-0 text-moss" aria-hidden="true" />
            </span>
          </Link>
        ) : (
          <Link href={backHref} className="btn btn-green">
            <ArrowLeft size={20} aria-hidden="true" />
            See all {section}
          </Link>
        )}
      </nav>
    </main>
  );
}
