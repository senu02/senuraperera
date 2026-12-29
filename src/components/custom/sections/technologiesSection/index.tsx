const skills = [
  { title: "Languages", items: ["JavaScript", "Java", "C", "PHP", "HTML"] },
  {
    title: "Frameworks and libraries",
    items: ["React", "Next.js", "Spring Boot", "Tailwind CSS"],
  },
  { title: "Databases", items: ["MySQL", "SQLite", "MongoDB"] },
  { title: "Headless CMS", items: ["Directus", "Strapi"] },
  { title: "Tools and platforms", items: ["Git and GitHub", "Android Studio"] },
  { title: "Design", items: ["Figma", "UI/UX design"] },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="section-title">Tools I work with</h2>
        <dl>
          {skills.map((group) => (
            <div
              key={group.title}
              className="grid gap-1 border-t border-line py-5 last:border-b md:grid-cols-[220px_1fr] md:gap-6"
            >
              <dt className="text-[17px] leading-[30px] text-bark-soft">{group.title}</dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-1 text-[20px] font-semibold leading-[30px]">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
