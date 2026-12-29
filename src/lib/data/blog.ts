import sanitizeHtml from "sanitize-html";

// Posts are written on the blog site and read from its public pages, so new
// ones appear here without a code change.
const BLOG_URL = "https://senuraperera-blog.vercel.app";

// The only image source allowed in next.config.ts.
const IMAGE_BASE =
  "https://ovtcilkurceahijghvso.supabase.co/storage/v1/object/public/blog-images/";

export type BlogSection = "articles" | "novels";

/** Our section names mapped to the blog site's paths. */
const sourcePaths: Record<BlogSection, string> = {
  articles: "blogs",
  novels: "novels",
};

export interface BlogPost {
  slug: string;
  href: string;
  title: string;
  date: string;
  category: string;
  excerpt?: string;
  image?: string;
}

export interface FullPost extends BlogPost {
  content: string;
}

export const isBlogSection = (value: string): value is BlogSection =>
  Object.hasOwn(sourcePaths, value);

/** Language tag for text that may be Sinhala. */
export const langOf = (text = "") =>
  /[\u0D80-\u0DFF]/.test(text) ? "si" : undefined;

const entities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  "#x27": "'",
  "#39": "'",
};

function toText(html = "") {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&(#?\w+);/g, (match, name) => entities[name] ?? match)
    .replace(/\s+/g, " ")
    .trim();
}

const textOf = (html: string, tag: string) =>
  toText(html.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`))?.[1]);

function imageOf(html: string) {
  const encoded = html.match(/<img[^>]*\ssrc="[^"]*?[?&;]url=([^&"]+)/)?.[1];
  const image = encoded && decodeURIComponent(encoded);
  return image?.startsWith(IMAGE_BASE) ? image : undefined;
}

function fetchPage(path: string) {
  return fetch(`${BLOG_URL}/${path}`, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(10_000),
  });
}

/** All posts in a section: articles newest first, novels in reading order. */
export async function getPosts(section: BlogSection): Promise<BlogPost[]> {
  const source = sourcePaths[section];
  try {
    const response = await fetchPage(source);
    if (!response.ok) throw new Error(`Blog list returned ${response.status}`);
    const html = await response.text();

    const cards = html.matchAll(
      new RegExp(`<a\\b[^>]*href="/${source}/([^"?#/]+)"[^>]*>([\\s\\S]*?)</a>`, "g"),
    );
    const posts = Array.from(cards).flatMap(([, slug, card]) => {
      const title = textOf(card, "h3");
      if (!title) return [];
      const [date = "", excerpt] = Array.from(
        card.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g),
        (m) => toText(m[1]),
      );
      return {
        slug,
        href: `/blog/${section}/${slug}`,
        title,
        date,
        category: textOf(card, "span"),
        excerpt,
        image: imageOf(card),
      };
    });
    if (posts.length === 0) throw new Error("No posts found on the blog list");

    return section === "novels" ? posts.reverse() : posts;
  } catch (error) {
    // While building, carry on without posts so the rest of the site can still
    // deploy. On the live site, throwing keeps the last good page online.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn(`Blog: could not load ${section} during the build.`, error);
    return [];
  }
}

/** Keeps formatting only: no scripts, styles, or embeds from the source page. */
function cleanContent(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "br", "hr", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s",
      "ul", "ol", "li", "blockquote", "pre", "code", "a", "img",
      "table", "thead", "tbody", "tr", "th", "td",
    ],
    allowedAttributes: { a: ["href"], img: ["src", "alt", "loading"], ol: ["start"] },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowProtocolRelative: false,
    transformTags: {
      h1: "h2",
      img: sanitizeHtml.simpleTransform("img", { loading: "lazy" }),
      // Links between posts stay on this site.
      a: (tagName, attribs) => ({
        tagName,
        attribs: {
          href: (attribs.href ?? "")
            .replace(BLOG_URL, "")
            .replace(/^\/blogs\/(?=.)/, "/blog/articles/")
            .replace(/^\/novels\/(?=.)/, "/blog/novels/"),
        },
      }),
    },
    // The editor leaves empty headings and paragraphs behind.
    exclusiveFilter: (frame) =>
      /^(p|h[2-4])$/.test(frame.tag) &&
      !frame.text.trim() &&
      frame.mediaChildren.length === 0,
  });
}

/** One full post, or null when the blog has no such post. */
export async function getPost(
  section: BlogSection,
  slug: string,
): Promise<FullPost | null> {
  if (!/^[\w%-]+$/.test(slug)) return null;

  const response = await fetchPage(`${sourcePaths[section]}/${slug}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Blog post returned ${response.status}`);

  const html = await response.text();
  const article = html.match(/<article\b[^>]*>([\s\S]*)<\/article>/)?.[1] ?? "";
  const [header, rest] = article.split(/<div class="prose-blog[^"]*">/);
  // Everything up to the "Back to all" link that closes the article.
  const content = cleanContent(rest?.split(/<div class="mt-14/)[0] ?? "");
  if (!content.trim()) throw new Error(`No content found for ${section}/${slug}`);

  return {
    slug,
    href: `/blog/${section}/${slug}`,
    title: textOf(header, "h1"),
    date: textOf(header, "p"),
    category: textOf(header, "span"),
    image: imageOf(header),
    excerpt: toText(content.replace(/<\/p>|<br\s*\/?>/g, " ")).slice(0, 155),
    content,
  };
}
