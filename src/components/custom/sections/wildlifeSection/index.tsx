import PawTrail from "@/components/common/pawTrail";

export default function WildlifeSection() {
  return (
    <section className="overflow-hidden bg-sprout py-16 text-canopy-deep lg:py-20">
      <div className="shell">
        <h2 className="section-title max-w-[18ch]">
          Inspired by nature, built with code.
        </h2>
      </div>
      <PawTrail className="mt-8 w-[680px] max-w-none md:w-full" />
    </section>
  );
}
