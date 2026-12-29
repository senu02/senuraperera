import Image from "next/image";
import Link from "next/link";
import BrandIcon from "@/components/common/brandIcons";
import { navLinks, socialLinks } from "@/lib/data/site";

export default function Footer() {
  return (
    <footer className="on-dark bg-canopy-deep text-mist">
      <div className="shell flex flex-col items-center gap-8 py-10 lg:flex-row lg:justify-between">
        <Link href="/">
          <Image
            src="/images/sp-logo-full.png"
            alt="Senura Perera. Inspired by nature, built with code."
            width={440}
            height={346}
            sizes="210px"
            className="h-auto w-[190px] md:w-[210px]"
          />
        </Link>

        <div className="flex flex-col items-center gap-5 lg:items-end">
          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center gap-x-6 lg:justify-end"
          >
            {[...navLinks, { label: "Contact", href: "/contact-us" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-[44px] items-center text-[17px] hover:text-sprout"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <ul className="flex gap-1 lg:-mr-[11px]">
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
      </div>

      <div className="border-t border-canopy-light">
        <p className="shell py-6 text-center text-[16px]">
          © {new Date().getFullYear()} Senura Perera. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
