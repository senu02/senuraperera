import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { langOf, type BlogPost } from "@/lib/data/blog";

export default function ArticleCard({ post }: { post: BlogPost }) {
  return (
    <article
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
  );
}
