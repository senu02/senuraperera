import type { Metadata } from "next";
import ProjectsBrowser from "@/components/custom/projectsBrowser";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Group and individual projects by Senura Perera: web platforms, mobile apps, and UI/UX design.",
};

export default function ProjectsPage() {
  return (
    <main className="shell py-14 lg:py-20">
      <h1 className="font-display text-[42px] font-bold leading-tight tracking-[-0.03em] md:text-[60px]">
        Projects
      </h1>
      <p className="mb-9 mt-4 max-w-[60ch] text-[18px] leading-relaxed text-bark-soft">
        Group and individual projects I&apos;ve built while studying and working,
        spanning web platforms, mobile apps, and UI/UX design.
      </p>
      <ProjectsBrowser />
    </main>
  );
}
