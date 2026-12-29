import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedRosettes } from "@/components/common/rosettes";

export default function HeroSection() {
  return (
    <section className="on-dark relative overflow-hidden bg-canopy text-white">
      <AnimatedRosettes className="absolute inset-0 h-full w-full text-moss [mask-image:linear-gradient(to_bottom,transparent_35%,black)] lg:[mask-image:linear-gradient(to_right,transparent_42%,black_75%)]" />

      <div className="shell relative grid items-center gap-12 py-14 lg:min-h-[min(760px,calc(100svh-72px))] lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <p className="flex items-center gap-3 text-[17px] font-medium text-mist">
            <span className="h-[10px] w-[10px] rounded-full bg-sprout" />
            Available for work
          </p>
          <h1 className="mt-5 font-display text-[42px] font-bold leading-[1.04] tracking-[-0.03em] md:text-[60px] lg:text-[52px] min-[1280px]:text-[68px]">
            I&apos;m Senura Perera,{" "}
            <span className="mt-3 block text-[28px] leading-[1.15] tracking-[-0.02em] text-sprout md:text-[38px] min-[1280px]:text-[44px]">
              Full Stack Developer
            </span>
          </h1>
          <p className="mt-6 max-w-[56ch] text-[18px] leading-relaxed text-mist md:text-[20px]">
            I design and develop complete web solutions, from responsive
            interfaces in React and Next.js to APIs and databases with Spring
            Boot and MySQL. I focus on clean code, clear user experience, and
            software that is easy to maintain.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/projects" className="btn btn-sprout">
              View projects
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link
              href="/contact-us"
              className="btn border-2 border-mist/50 bg-canopy hover:border-sprout hover:text-sprout"
            >
              Contact me
            </Link>
          </div>
        </div>

        {/* Leaf-shaped frame */}
        <div className="relative mx-auto aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-[80px_16px_80px_16px] lg:mr-0">
          <Image
            src="/images/senura-full.jpg"
            alt="Senura Perera smiling in a white shirt and navy tie, holding a black jacket, with greenery behind"
            fill
            preload
            sizes="(min-width: 600px) 420px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
