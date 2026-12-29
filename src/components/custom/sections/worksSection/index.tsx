import { Code2, Palette, Server, Smartphone } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Frontend development",
    description:
      "Responsive, pixel-perfect interfaces with React, Next.js, and Tailwind CSS that feel fast and intuitive to use.",
  },
  {
    icon: Server,
    title: "Backend development",
    description:
      "Robust APIs, databases, and server-side logic that power reliable and scalable applications.",
  },
  {
    icon: Palette,
    title: "UI/UX design",
    description:
      "Clean, modern visual designs and user flows that balance aesthetics with usability.",
  },
  {
    icon: Smartphone,
    title: "Responsive web apps",
    description:
      "Projects that look and perform great across devices, from mobile phones to large desktop screens.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="section-title">What I can do for you</h2>
        <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {services.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Icon size={32} strokeWidth={1.75} className="text-moss" aria-hidden="true" />
              <h3 className="mt-4 font-display text-[23px] font-bold">{title}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-bark-soft">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
