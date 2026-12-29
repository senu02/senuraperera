import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import BrandIcon from "@/components/common/brandIcons";
import type { Project } from "@/lib/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, image, imageFit, tags, type, githubUrl, liveUrl } =
    project;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[20px] bg-leaf">
      <div className="relative aspect-[3/2] bg-lichen-deep">
        <Image
          src={image}
          alt={`Screenshot of ${title}`}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 600px) 50vw, 100vw"
          className={
            imageFit === "contain" ? "object-contain p-4" : "object-cover object-top"
          }
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[23px] font-bold leading-tight">{title}</h3>
        <p className="mt-1 text-[15px] font-medium text-moss">{type}</p>
        <p className="mt-3 text-[17px] leading-relaxed text-bark-soft">
          {description}
        </p>

        <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-lichen px-3 py-1 text-[14px] font-medium"
            >
              {tag}
            </li>
          ))}
        </ul>

        {(githubUrl || liveUrl) && (
          <div className="mt-auto flex flex-wrap gap-x-6 pt-5">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${title}`}
                className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-moss underline-offset-4 hover:underline"
              >
                <ArrowUpRight size={20} aria-hidden="true" />
                Visit site
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View code for ${title} on GitHub`}
                className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-moss underline-offset-4 hover:underline"
              >
                <BrandIcon name="github" className="h-5 w-5" />
                View code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
