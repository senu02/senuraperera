"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data/site";

// Services is hidden in the header only; the footer still links to it.
// To bring it back, use navLinks directly.
const headerLinks = navLinks.filter((item) => item.label !== "Services");

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const links = headerLinks.map((item) => {
    const active =
      pathname === item.href ||
      (item.href !== "/" && pathname.startsWith(`${item.href}/`));
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={close}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-[44px] items-center text-[17px] font-medium underline-offset-8 decoration-2 decoration-sprout hover:text-sprout ${
          active ? "text-white underline" : "text-mist"
        }`}
      >
        {item.label}
      </Link>
    );
  });

  return (
    <header className="on-dark sticky top-0 z-50 bg-canopy text-white">
      <div className="shell flex h-[72px] items-center justify-between">
        <Link href="/" onClick={close} className="flex items-center gap-3">
          <Image
            src="/images/sp-logo-round.png"
            alt="Senura Perera, home"
            width={184}
            height={184}
            sizes="56px"
            loading="eager"
            className="h-[52px] w-[52px] md:h-[56px] md:w-[56px]"
          />
          <Image
            src="/images/sp-logo-name.png"
            alt=""
            width={419}
            height={32}
            sizes="160px"
            loading="eager"
            className="h-auto w-[140px] md:w-[160px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-8">
          {links}
          <Link href="/contact-us" className="btn btn-sprout">
            Contact me
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 flex h-[48px] w-[48px] cursor-pointer items-center justify-center lg:hidden"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-t border-canopy-light bg-canopy pb-6 pt-3 shadow-xl lg:hidden"
        >
          <div className="shell flex flex-col gap-1">
            {links}
            <Link href="/contact-us" onClick={close} className="btn btn-sprout mt-3">
              Contact me
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
