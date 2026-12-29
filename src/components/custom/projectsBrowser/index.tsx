"use client";

import { useState } from "react";
import ProjectCard from "@/components/common/cards/projectCard";
import { projects } from "@/lib/data/projects";

const filters = ["All", ...new Set(projects.map((p) => p.type))];

export default function ProjectsBrowser() {
  const [active, setActive] = useState("All");
  const matching = (filter: string) =>
    filter === "All" ? projects : projects.filter((p) => p.type === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={filter === active}
            onClick={() => setActive(filter)}
            className={`min-h-[44px] cursor-pointer rounded-full px-5 font-semibold transition-colors ${
              filter === active
                ? "bg-canopy text-white"
                : "bg-lichen-deep text-bark hover:bg-line"
            }`}
          >
            {filter === "All" ? "All projects" : `${filter}s`} ({matching(filter).length})
          </button>
        ))}
      </div>

      <h2 className="sr-only">Project list</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {matching(active).map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
