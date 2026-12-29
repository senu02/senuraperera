import Link from "next/link";
import BrandIcon from "@/components/common/brandIcons";
import { navLinks, socialLinks } from "@/lib/data/site";

export default function Footer() {
  return (
    <footer className="on-dark bg-canopy-deep text-mist">
      <div className="shell flex flex-col items-center gap-6 py-10 lg:flex-row lg:justify-between">
        <p className="text-center lg:text-left">
          © {new Date().getFullYear()} Senura Perera. All rights reserved.
        </p>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6">
          {[...navLinks, { label: "Contact", href: "/contact-us" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-[44px] items-center hover:text-sprout"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ul className="flex gap-1">
          {socialLinks.map((social) => (
            <li key={social.service}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="flex h-[44px] w-[44px] items-center justify-center rounded-full hover:text-sprout"
              >
                <BrandIcon name={social.service} className="h-[22px] w-[22px]" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
