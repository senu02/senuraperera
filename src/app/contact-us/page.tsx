import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import BrandIcon from "@/components/common/brandIcons";
import ContactForm from "@/components/custom/contactForm";
import { contact, socialLinks } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Senura Perera by email, phone, WhatsApp, or LinkedIn.",
};

const linkedin = socialLinks.find((s) => s.service === "linkedin")!;
const iconClass = "h-6 w-6 shrink-0 text-moss";

const methods = [
  {
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: <Mail className={iconClass} aria-hidden="true" />,
  },
  {
    label: "Phone",
    value: contact.phone,
    href: contact.phoneHref,
    icon: <Phone className={iconClass} aria-hidden="true" />,
  },
  {
    label: "WhatsApp",
    value: contact.phone,
    href: contact.whatsapp,
    icon: <BrandIcon name="whatsapp" className={iconClass} />,
  },
  {
    label: "LinkedIn",
    value: "Senura Perera",
    href: linkedin.href,
    icon: <BrandIcon name="linkedin" className={iconClass} />,
  },
];

export default function ContactPage() {
  return (
    <main className="shell grid gap-12 py-14 lg:grid-cols-[1fr_1.25fr] lg:gap-16 lg:py-20">
      <div>
        <h1 className="font-display text-[42px] font-bold leading-tight tracking-[-0.03em] md:text-[60px]">
          Get in touch
        </h1>
        <p className="mt-4 max-w-[50ch] text-[18px] leading-relaxed text-bark-soft">
          Whether it&apos;s a project idea, a job opportunity, or just a quick hello,
          reach out through any of these channels or send me a message.
        </p>

        <ul className="mt-8">
          {methods.map((method) => {
            const external = method.href.startsWith("http");
            return (
              <li key={method.label} className="border-t border-line last:border-b">
                <a
                  href={method.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 py-4"
                >
                  {method.icon}
                  <span className="min-w-0">
                    <span className="block text-[15px] text-bark-soft">{method.label}</span>
                    <span className="block break-words text-[18px] font-semibold underline-offset-4 group-hover:underline">
                      {method.value}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <ContactForm />
    </main>
  );
}
