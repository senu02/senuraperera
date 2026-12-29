import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/lib/data/site";

export default function ContactSection() {
  return (
    <section className="on-dark bg-canopy py-20 text-white lg:py-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-title">Let&apos;s build something together</h2>
          <p className="mt-5 max-w-[50ch] text-[18px] leading-relaxed text-mist">
            Have a project in mind or just want to say hi? I&apos;m always open to
            discussing new ideas, opportunities, and collaborations.
          </p>
          <Link href="/contact-us" className="btn btn-sprout mt-8">
            Send me a message
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>

        <ul className="text-[18px] font-medium md:text-[20px]">
          <li className="border-t border-canopy-light">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-4 py-5 hover:text-sprout"
            >
              <Mail className="shrink-0 text-sprout" aria-hidden="true" />
              <span className="min-w-0 break-words">{contact.email}</span>
            </a>
          </li>
          <li className="border-t border-canopy-light">
            <a
              href={contact.phoneHref}
              className="flex items-center gap-4 py-5 hover:text-sprout"
            >
              <Phone className="shrink-0 text-sprout" aria-hidden="true" />
              {contact.phone}
            </a>
          </li>
          <li className="flex items-center gap-4 border-y border-canopy-light py-5">
            <MapPin className="shrink-0 text-sprout" aria-hidden="true" />
            {contact.location}
          </li>
        </ul>
      </div>
    </section>
  );
}
