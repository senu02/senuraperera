import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/common/cards/projectCard";
import { projects } from "@/lib/data/projects";

export default function ProjectsSection() {
  return (
    <section className="bg-lichen-deep py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="section-title">A few things I&apos;ve built</h2>
          <Link href="/projects" className="btn btn-green">
            See all {projects.length} projects
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
